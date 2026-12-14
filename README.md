# AZK2HAB3 · Teknik Digital hands-on session

A static slide deck for the master–slave JK flip-flop in Task 1 and a choice of counter build. Task 2 is the synchronous four-bit counter. Task 3 is the alternative asynchronous ripple counter. Open `index.html` locally or serve this folder as a static site.

## Publish with GitHub Pages

1. Copy **the contents of this folder** to the root of your GitHub repository, including `.nojekyll` and `assets/`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select **`ghpage`** and **/ (root)**, then save.
4. Open the URL shown in the Pages settings once deployment succeeds.

All local links work from a project subpath. The four demo slides link to their Dropbox preview pages. The D-latch and ripple counter demos include local MP4 files. The JK and synchronous counter players stream from Dropbox.

## Circuit variants

The supplied counter schematic depicts the prototype with a 74LS283 and two 74HC74s. The assembly deck depicts a 74HC283 and a 74HC175. Use the wiring and BOM for the implementation you are building. The Task 2 timing slide uses a slow-motion 3 → 4 animation to show the adder and register operating together.

For the JK, the web deck and final diagram use U5 pins 5 and 6 for the complementary clock. The attached JK PDF has a different inverter assignment.

The JK section starts with the two independent D latches and includes a standalone pushbutton clock schematic and timing diagram.

The Uno clock slide shows the required common-ground jumper. The simulation slide links to the bundled Logisim Evolution file at `assets/sequential_circuit.circ`.

Task 3 uses two SN74LS76N ICs, a 74LS14 pushbutton clock with a 4.7 kΩ resistor and 10 µF capacitor, and four active-high LED branches on the Q outputs. The schematic is `assets/ripple-counter-wiring.pdf`. The propagation-delay slide includes a slow-motion animation of the 3 → 4 transition. The 7476 pinout is in the appendix.
