"use client";
import { useState } from "react";
import { Button, Card, Input, Switch, Alert } from "@thepscreator/rivet-ui";
export default function Page() {
  const [name, setName] = useState("");
  return (
    <Card>
      <h1>New project</h1>
      <form
        style={{ display: "grid", gap: 18 }}
        onSubmit={(e) => {
          e.preventDefault();
          setName(new FormData(e.currentTarget).get("project"));
        }}
      >
        <Input
          name="project"
          aria-label="Project name"
          placeholder="Project name"
          required
        />
        <label>
          <Switch name="private" /> Private project
        </label>
        <Button type="submit">Create project</Button>
        {name && (
          <Alert variant="success">{name} created in this preview.</Alert>
        )}
      </form>
    </Card>
  );
}
