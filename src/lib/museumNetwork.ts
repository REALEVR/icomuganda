import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";

/**
 * The East African Museum Network data layer.
 *
 * New applications arrive by email from /join-network. This layer serves the
 * review page at /admin/museums and the extra listings in the directory. It
 * needs a Firestore database, which the project in firebase-applet-config.json
 * does not have yet.
 */

export type ApplicationStatus = "pending" | "approved" | "rejected";

export interface MuseumApplication {
  id: string;
  museumName: string;
  country: string;
  region: string;
  culture: string;
  type: string;
  description: string;
  website?: string;
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  logoUrl?: string;
  imageUrl?: string;
  status: ApplicationStatus;
  submittedAt?: Timestamp;
  reviewedAt?: Timestamp;
  rejectionReason?: string;
}

export interface NetworkMuseumRecord {
  id: string;
  name: string;
  region: string;
  country: string;
  culture: string;
  type: string;
  img: string;
  logo?: string;
  gallery: string[];
  tags: string[];
  description: string;
  detailedDescription: string;
  operatingHours: { day: string; hours: string }[];
  mapEmbed: string;
  location: string;
  admission: string;
  website?: string;
  foundingMember: false;
  publishedAt?: Timestamp;
}

const APPLICATIONS_COLLECTION = "museumApplications";
const MUSEUMS_COLLECTION = "museums";

export async function listApplications(): Promise<MuseumApplication[]> {
  const snap = await getDocs(
    query(collection(db, APPLICATIONS_COLLECTION), orderBy("submittedAt", "desc"))
  );
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })) as MuseumApplication[];
}

export async function listPendingApplications(): Promise<MuseumApplication[]> {
  const all = await listApplications();
  return all.filter((a) => a.status === "pending");
}

export async function listApprovedMuseums(): Promise<NetworkMuseumRecord[]> {
  const snap = await getDocs(collection(db, MUSEUMS_COLLECTION));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })) as NetworkMuseumRecord[];
}

/** Approve an application: publish it to the public directory and mark it reviewed. */
export async function approveApplication(app: MuseumApplication): Promise<void> {
  const record: Omit<NetworkMuseumRecord, "id"> = {
    name: app.museumName,
    region: app.region,
    country: app.country,
    culture: app.culture,
    type: app.type || "Community",
    img: app.imageUrl || app.logoUrl || "",
    logo: app.logoUrl,
    gallery: [app.imageUrl || app.logoUrl || ""],
    tags: [app.culture, app.country].filter(Boolean),
    description: app.description,
    detailedDescription: app.description,
    operatingHours: [{ day: "Contact museum", hours: "See official website" }],
    mapEmbed: "",
    location: `${app.region}, ${app.country}`,
    admission: "Contact museum for details",
    website: app.website,
    foundingMember: false,
    publishedAt: serverTimestamp() as unknown as Timestamp,
  };
  await addDoc(collection(db, MUSEUMS_COLLECTION), record);
  await updateDoc(doc(db, APPLICATIONS_COLLECTION, app.id), {
    status: "approved",
    reviewedAt: serverTimestamp(),
  });
}

export async function rejectApplication(id: string, reason?: string): Promise<void> {
  await updateDoc(doc(db, APPLICATIONS_COLLECTION, id), {
    status: "rejected",
    reviewedAt: serverTimestamp(),
    ...(reason ? { rejectionReason: reason } : {}),
  });
}

export async function removeMuseumFromDirectory(id: string): Promise<void> {
  await deleteDoc(doc(db, MUSEUMS_COLLECTION, id));
}
