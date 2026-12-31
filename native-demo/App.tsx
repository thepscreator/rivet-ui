import React, { useState } from "react";
import { View, Text } from "react-native";
import { Button, Card, Input, Switch } from "@thepscreator/rivet-ui/native";

function Project() {
  const [name, setName] = useState("");
  const [hidden, setHidden] = useState(false);
  const [saved, save] = useState("");
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
      <Card style={{ gap: 16 }}>
        <Text style={{ fontSize: 24, fontWeight: "600", color: "#19191d" }}>
          New project
        </Text>
        <Input
          accessibilityLabel="Project name"
          placeholder="Project name"
          value={name}
          onChangeText={setName}
        />
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text style={{ color: "#19191d" }}>Private project</Text>
          <Switch
            accessibilityLabel="Private project"
            value={hidden}
            onValueChange={setHidden}
          />
        </View>
        <Button
          disabled={!name.trim()}
          onPress={() => save(name.trim() + (hidden ? " (private)" : ""))}
        >
          Create project
        </Button>
        {saved && (
          <Text style={{ color: "#19191d" }}>
            Created {saved} in this preview.
          </Text>
        )}
      </Card>
    </View>
  );
}

import { recipes } from "./generated/recipes";
import { examples } from "./examples";
import { ScrollView } from "react-native";
function Catalog() {
  const [index, set] = useState(0);
  const [task,show]=useState(false);
  const list = Object.entries(task?recipes:examples);
  const [name, Demo] = list[index];
  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Button
          variant="outline"
          onPress={() => set((index + list.length - 1) % list.length)}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          onPress={() => set((index + 1) % list.length)}
        >
          Next
        </Button>
      </View>
      <Text style={{ fontSize: 22 }}>
        {name} · {index + 1}/{list.length}
      </Text>
      <Button variant="outline" onPress={()=>show(!task)}>{task?"Basic example":"Try a task"}</Button>
      <Demo />
    </ScrollView>
  );
}
export default function App() {
  const [gallery, toggle] = useState(true);
  return (
    <View style={{ flex: 1, paddingTop: 64, backgroundColor: "white" }}>
      <Button variant="ghost" onPress={() => toggle(!gallery)}>
        {gallery ? "Try project form" : "Browse components"}
      </Button>
      {gallery ? <Catalog /> : <Project />}
    </View>
  );
}
