"use client";

import { useState } from "react";
import { formatDateTime } from "@/lib/format";
import { IdeaComment, Profile } from "@/types/fish-tank";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

interface CommentThreadProps {
  comments: IdeaComment[];
  profilesById: Record<string, Profile>;
  onComment: (body: string) => void;
}

export function CommentThread({ comments, profilesById, onComment }: CommentThreadProps) {
  const [body, setBody] = useState("");

  return (
    <Card>
      <CardHeader className="border-b border-[#E2E8F0]">
        <CardTitle className="text-[#0F172A]">Comments</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-3">
          {comments.length === 0 ? (
            <div className="rounded-[22px] border border-dashed border-[#E2E8F0] bg-[#F8FAFC] px-4 py-8 text-sm text-[#64748B]">
              No comments yet. Capture the reasoning while it is still fresh.
            </div>
          ) : (
            comments.map((comment) => {
              const author = comment.author_profile_id
                ? profilesById[comment.author_profile_id] ?? null
                : null;

              return (
                <div key={comment.id} className="rounded-[22px] border border-[#E2E8F0] bg-[#FCFDFE] p-4">
                  <div className="flex items-center gap-3">
                    <Avatar size="sm">
                      <AvatarFallback>{author?.full_name?.slice(0, 1) ?? "?"}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium text-[#0F172A]">{author?.full_name ?? "Unknown"}</div>
                      <div className="text-xs text-[#64748B]">{formatDateTime(comment.created_at)}</div>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[#64748B]">{comment.body}</p>
                </div>
              );
            })
          )}
        </div>

        <div className="space-y-3">
          <Textarea
            value={body}
            onChange={(event) => setBody(event.target.value)}
            className="min-h-28"
            placeholder="Add a note, reaction, or decision rationale."
          />
          <div className="flex justify-end">
            <Button
              onClick={() => {
                if (!body.trim()) {
                  return;
                }
                onComment(body.trim());
                setBody("");
              }}
            >
              Add comment
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
