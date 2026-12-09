# AZK2HAB3 · Teknik Digital hands-on session

A static slide deck for a master–slave JK flip-flop and a synchronous four-bit counter. Open `index.html` locally or serve this folder as a static site.

## Publish with GitHub Pages

1. Copy **the contents of this folder** to the root of your GitHub repository, including `.nojekyll` and `assets/`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the branch containing the files and **/ (root)**, then save.
4. Open the URL shown in the Pages settings once deployment succeeds.

All local links work from a project subpath. The three requested Dropbox share URLs are used as HTML video sources with `raw=1`. The original share links are provided beside the players. The D-latch slide also has a bundled narrated copy. For fully reliable offline playback of the two remaining demos, place authorized MP4 copies in `assets/` and replace their video `src` values with relative paths.

## Circuit variants

The supplied counter schematic depicts the prototype with a 74LS283 and two 74HC74s. The assembly deck depicts a 74HC283 and a 74HC175. Use the wiring and BOM for the implementation you are building.

For the JK, the web deck and final diagram use U5 pins 5 and 6 for the complementary clock. The attached JK PDF has a different inverter assignment.

The JK section starts with the two independent D latches and includes a standalone pushbutton clock schematic and timing diagram.

The Uno clock slide shows the required common-ground jumper. The simulation slide links to the bundled Logisim Evolution file at `assets/sequential_circuit.circ`.
