"use client";

import { redirect } from "next/navigation";

let isRefreshing = false;

type QueueEntry = {
  resolve: (value: Response | PromiseLike<Response>) => void;
  reject: (err: unknown) => void;
};

let requestsQueue: QueueEntry[] = [];

export async function customFetch(
  url: string,
  init?: RequestInit,
): Promise<Response> {
  const response = await fetch(url, init);

  if (response.status === 401) {
    if (isRefreshing) {
      return new Promise<Response>((resolve, reject) => {
        requestsQueue.push({
          resolve: () => resolve(fetch(url, init)),
          reject,
        });
      });
    }

    isRefreshing = true;

    try {
      const refreshResponse = await fetch("/api/auth/refresh", {
        method: "POST",
      });

      if (refreshResponse.ok) {
        for (const entry of requestsQueue) {
          entry.resolve(fetch(url, init));
        }
        requestsQueue = [];
        isRefreshing = false;
        return fetch(url, init);
      }

      for (const entry of requestsQueue) {
        entry.reject(new Error("Session expired"));
      }
      requestsQueue = [];
      isRefreshing = false;
      redirect("/login");
    } catch (error) {
      for (const entry of requestsQueue) {
        entry.reject(new Error("Session expired"));
      }
      requestsQueue = [];
      isRefreshing = false;
      redirect("/login");
    }
  }

  return response;
}
