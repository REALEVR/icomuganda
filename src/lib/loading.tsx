import { Component, type ReactNode } from "react";

/** Tries a download again before giving up: mobile connections drop. */
export async function withRetry<T>(load: () => Promise<T>): Promise<T> {
  for (const wait of [800, 2500]) {
    try {
      return await load();
    } catch {
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
  }
  return load();
}

interface Props {
  fallback: ReactNode;
  children: ReactNode;
  key?: string;
}

/** Keeps one part that failed to load from blanking the whole page. */
export class LoadBoundary extends Component<Props, { failed: boolean }> {
  declare props: Props;
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function PageDidNotLoad() {
  return (
    <div role="alert" className="wrap min-h-[70vh] pt-14 pb-24 lg:pt-20">
      <h1 className="display display-xl max-w-[14ch]">This page didn't load</h1>
      <p className="lede mt-6 text-slate">Check your connection, then try again.</p>
      <button type="button" onClick={() => window.location.reload()} className="btn btn-primary mt-8">Try again</button>
    </div>
  );
}
