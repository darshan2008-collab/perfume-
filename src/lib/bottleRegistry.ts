export interface BottlePose {
  rotX?: number;
  rotY?: number;
  rotZ?: number;
  scaleMult?: number;
  opacity?: number;
  offsetY?: number;
}

export interface RegisteredPlaceholder {
  key: string;
  fragranceId: string;
  element: HTMLElement;
  isVisible: boolean;
  priority: number;
  getPose: () => BottlePose;
}

class BottleRegistry {
  private items = new Map<string, RegisteredPlaceholder>();
  private observer: IntersectionObserver | null = null;

  private ensureObserver() {
    if (this.observer || typeof window === "undefined") return;
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const key = (entry.target as HTMLElement).dataset.bottleKey;
          if (!key) continue;
          const item = this.items.get(key);
          if (item) {
            item.isVisible = entry.isIntersecting;
          }
        }
      },
      { rootMargin: "150px 0px" }
    );
  }

  register(
    key: string,
    fragranceId: string,
    element: HTMLElement,
    getPose: () => BottlePose,
    priority = 1
  ) {
    this.ensureObserver();
    element.dataset.bottleKey = key;
    this.items.set(key, {
      key,
      fragranceId,
      element,
      isVisible: true,
      priority,
      getPose,
    });
    this.observer?.observe(element);

    return () => {
      this.observer?.unobserve(element);
      this.items.delete(key);
    };
  }

  getVisibleItems(): RegisteredPlaceholder[] {
    const out: RegisteredPlaceholder[] = [];
    this.items.forEach((item) => {
      if (item.isVisible && item.element.isConnected) {
        out.push(item);
      }
    });
    return out;
  }

  getByKey(key: string): RegisteredPlaceholder | undefined {
    return this.items.get(key);
  }
}

export const bottleRegistry = new BottleRegistry();
