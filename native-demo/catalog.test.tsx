import React from "react";
import { render, fireEvent, screen } from "@testing-library/react-native";
import { examples } from "./examples";
import * as library from "@thepscreator/rivet-ui/native";
test("catalog parity", () => {
  expect(Object.keys(library).sort()).toEqual(Object.keys(examples).sort());
  expect(Object.keys(library).length).toBeGreaterThanOrEqual(110);
});
test.each(Object.entries(examples))("renders %s", (_, Demo) => {
  const view = render(<Demo />);
  expect(view.toJSON()).toBeTruthy();
});
test("native interactions", () => {
  const view = render(<examples.Checkbox />);
  fireEvent.press(screen.getByRole("checkbox"));
  expect(screen.getByRole("checkbox")).toBeChecked();
});
test("interact with Select", () => {
  render(<examples.Select />);
  fireEvent.press(screen.getByText(/Role/));
  fireEvent.press(screen.getByText("Viewer"));
  expect(screen.getByText(/Role · Viewer/)).toBeTruthy();
});
test("interact with Dialog", () => {
  render(<examples.Dialog />);
  fireEvent.press(screen.getByText("Open"));
  fireEvent.press(screen.getByText("Close"));
});
test("interact with Slider", () => {
  render(<examples.Slider />);
  fireEvent(screen.getByLabelText("Volume"), "accessibilityAction", {
    nativeEvent: { actionName: "increment" },
  });
  expect(screen.getByLabelText("Volume").props.accessibilityValue.now).toBe(41);
});
test("interact with NumberInput", () => {
  render(<examples.NumberInput />);
  fireEvent.press(screen.getByLabelText("Increase"));
  expect(screen.getByText(/Seats · 4/)).toBeTruthy();
});
test("interact with FlipCard", () => {
  render(<examples.FlipCard />);
  fireEvent.press(screen.getByText("Flip card"));
  expect(screen.getByText(/Rust-powered/)).toBeTruthy();
});
test("interact with PinInput", () => {
  render(<examples.PinInput />);
  fireEvent.changeText(
    screen.getByLabelText("Verification code"),
    "abc12345678",
  );
  expect(screen.getByDisplayValue("123456")).toBeTruthy();
});
test.each([
  ["Toggle", "Toggle", true],
  ["RadioGroup", "○ Team", 1],
  ["ChipGroup", "Code", [1]],
  ["Stepper", "2 Plan", 1],
  ["Pagination", "Next", 2],
  ["LikeButton", "♡ LikeButton", true],
  ["BookmarkButton", "＋ BookmarkButton", true],
  ["Carousel", "→", 1],
  ["Rating", "☆", 1],
  ["ColorPicker", " ", "#cc400d"],
] as const)("%s emits a controlled value", (name, text, next) => {
  const Component = library[name];
  const fn = jest.fn();
  render(
    <Component
      label={name}
      items={[
        "Design",
        name === "ChipGroup" ? "Code" : name === "Stepper" ? "Plan" : "Team",
      ]}
      total={5}
      colors={["#cc400d"]}
      onValueChange={fn}
    />,
  );
  fireEvent.press(screen.getAllByText(text, { normalizer: (s) => s })[0]);
  expect(fn).toHaveBeenCalledWith(next);
});
test("password and search", () => {
  render(
    <>
      <library.PasswordInput label="Secret" />
      <library.SearchInput label="Find" />
    </>,
  );
  fireEvent.press(screen.getByText("Show"));
  expect(screen.getByLabelText("Secret").props.secureTextEntry).toBe(false);
  fireEvent.changeText(screen.getByLabelText("Find"), "abc");
  fireEvent.press(screen.getByText("Clear"));
  expect(screen.getByLabelText("Find").props.value).toBe("");
});
test("menu and tabs", () => {
  const fn = jest.fn();
  render(
    <>
      <library.Menu label="Actions" items={["Publish"]} onSelect={fn} />
      <library.Tabs items={["One", "Two"]} value={0} onChange={fn} />
    </>,
  );
  fireEvent.press(screen.getByText(/Actions/));
  fireEvent.press(screen.getByText("Publish"));
  expect(fn).toHaveBeenCalledWith(0);
  fireEvent.press(screen.getByText("Two"));
  expect(fn).toHaveBeenLastCalledWith(1);
});
test("disabled controls reject input", () => {
  const fn = jest.fn();
  render(<library.Toggle label="Mute" disabled onValueChange={fn} />);
  fireEvent.press(screen.getByText("Mute"));
  expect(fn).not.toHaveBeenCalled();
});
test("motion actions", () => {
  const press = jest.fn();
  render(<library.OrbitCard label="Explore" onPress={press} />);
  fireEvent.press(screen.getByLabelText("Explore"));
  expect(press).toHaveBeenCalledTimes(1);
});
test("range boundaries", () => {
  render(<library.RangePicker label="Band" defaultValue={[20, 23]} />);
  fireEvent(screen.getByLabelText("Band minimum"), "accessibilityAction", {
    nativeEvent: { actionName: "increment" },
  });
  expect(
    screen.getByLabelText("Band minimum").props.accessibilityValue.now,
  ).toBe(23);
});
test("deck transitions", () => {
  render(<examples.FlashcardDeck />);
  fireEvent.press(screen.getByText("Answer"));
  expect(screen.getByText("Tokyo")).toBeTruthy();
  fireEvent.press(screen.getByText("Next card"));
  expect(screen.getByText("Capital of France?")).toBeTruthy();
});
test("Optics responds to presses and accessibility increments", () => {
  const change = jest.fn();
  render(
    <>
      <library.DuskSwitch label="Dark mode" onValueChange={change} />
      <library.HorizonDial
        label="Level"
        defaultValue={67}
        onValueChange={change}
      />
      <library.PrismSwitch
        label="Mode"
        items={["Ask", "Plan", "Build"]}
        onValueChange={change}
      />
      <library.AgentBloom
        label="Task"
        status="waiting"
        detail="Choose an option"
      />
    </>,
  );
  fireEvent.press(screen.getByRole("switch"));
  expect(change).toHaveBeenLastCalledWith(true);
  fireEvent(screen.getByRole("adjustable"), "accessibilityAction", {
    nativeEvent: { actionName: "increment" },
  });
  expect(change).toHaveBeenLastCalledWith(68);
  fireEvent.press(screen.getByText("Build"));
  expect(change).toHaveBeenLastCalledWith(2);
  fireEvent.press(screen.getByText(/Task/));
  expect(screen.getByText("Choose an option")).toBeTruthy();
});
test("illustrated controls report choice, step, consent, detail and telemetry", () => {
  const onChange = jest.fn();
  render(
    <>
      <library.MercuryDock
        label="Workspace"
        items={["Inbox", "Files", "Tasks"]}
        onValueChange={onChange}
      />
      <library.PearlStepper
        label="Pearls"
        defaultValue={5}
        onValueChange={onChange}
      />
      <library.GuardrailGate label="Consent" onValueChange={onChange} />
      <library.CitationStack label="Source" detail="Page 18" />
      <library.TokenGarden label="Budget" value={130} />
    </>,
  );
  fireEvent.press(screen.getByLabelText("Workspace Tasks"));
  fireEvent.press(screen.getByLabelText("Increase Pearls"));
  fireEvent.press(screen.getByLabelText("Consent"));
  expect(onChange.mock.calls).toEqual([[2], [6], [true]]);
  fireEvent.press(screen.getByLabelText("Source"));
  expect(screen.getByText("Page 18")).toBeTruthy();
  expect(screen.getByRole("progressbar").props.accessibilityValue.now).toBe(
    100,
  );
});
test("Optics exposes the mapped value and measured completion", () => {
  render(
    <>
      <library.HorizonDial label="Detail" value={65} valueText="58 lines" />
      <library.AgentBloom
        label="Drawing"
        status="working"
        progress={48.6}
        detail="28 of 58 lines"
      />
    </>,
  );
  expect(screen.getByRole("adjustable").props.accessibilityValue.text).toBe(
    "58 lines",
  );
  expect(screen.getByText(/working 49%/)).toBeTruthy();
  fireEvent.press(screen.getByText(/Drawing/));
  expect(screen.getByText("28 of 58 lines")).toBeTruthy();
});

import { recipes } from "./generated/recipes";
test.each(Object.entries(recipes))("renders task %s", (_, Demo) => {
  expect(render(<Demo />).toJSON()).toBeTruthy();
});
test("adding a print changes the order total",()=>{
 render(<recipes.CartButton/>);
 fireEvent.press(screen.getByLabelText("Add print"));
 expect(screen.getByText(/1 print · \$18/)).toBeTruthy();
});
test("a measured temperature updates its accessible units",()=>{
 render(<recipes.TemperatureFlame/>);
 const slider=screen.getByRole("adjustable");
 fireEvent(slider,"accessibilityAction",{nativeEvent:{actionName:"increment"}});
 expect(slider.props.accessibilityValue.text).toBe("1.38");
});
