"use client";

import { useMemo, useState } from "react";
import { STAGE_FIELDS } from "@/lib/constants";
import { IdeaStageData, StageName } from "@/types/fish-tank";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface StageDataFormProps {
  stage: StageName;
  stageData: IdeaStageData | undefined;
  onSave: (data: Record<string, string>, completed: boolean) => void;
}

export function StageDataForm({ stage, stageData, onSave }: StageDataFormProps) {
  const fields = useMemo(() => STAGE_FIELDS[stage], [stage]);
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(fields.map((field) => [field.key, stageData?.data[field.key] ?? ""])),
  );

  return (
    <Card className="rounded-2xl border-border bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="text-[#0F172A]">{stage} inputs</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {fields.map((field) => (
          <div key={field.key} className="grid gap-2">
            <Label htmlFor={field.key}>{field.label}</Label>
            <Textarea
              id={field.key}
              value={values[field.key] ?? ""}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  [field.key]: event.target.value,
                }))
              }
              placeholder={field.placeholder}
              className="min-h-28"
            />
          </div>
        ))}

        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="outline" onClick={() => onSave(values, false)}>
            Save draft
          </Button>
          <Button onClick={() => onSave(values, true)}>Save stage data</Button>
        </div>
      </CardContent>
    </Card>
  );
}
