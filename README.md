# AZK2HAB3 · Teknik Digital

Hands-on breadboard lab for a **master–slave JK flip-flop** and a **4-bit synchronous up-counter**.

## Lab slides

Open the live slide deck from **Deployments → github-pages** in the repository. The deck includes the wiring diagrams, parts lists, three demo videos, and an interactive counter. The slide source is on the `ghpage` branch. To view that copy locally, check out `ghpage` and open `index.html`.

## Task 1 · Build a JK flip-flop

1. **Build two independent D latches.** Give each latch its own D and Enable switches. Verify that Q follows D while Enable is HIGH and holds its last value while Enable is LOW.
2. **Build the clock and link the latches.** The pushbutton drives a 47 kΩ / 100 nF RC node. The first 74HC14 Schmitt-trigger inverter makes a sharp, rising CLK edge on press. The second makes CLK′ for the master. Verify the master–slave circuit as a D flip-flop before adding the J/K logic.
3. **Add the J/K feedback.** Use a 74HC08 and 74HC32 to generate the master input `D = JQ′ + K′Q` from the slave outputs. Initialize with J = 0 and K = 1, then verify hold, reset, set, and one toggle per press.

| J | K | Q on a rising clock edge |
|---|---|---|
| 0 | 0 | Hold |
| 0 | 1 | Reset to 0 |
| 1 | 0 | Set to 1 |
| 1 | 1 | Toggle |

**Demo videos** · [D latch](https://www.dropbox.com/scl/fi/1opeysl7clk10nckt1b0a/D_Latch_Narrated.mp4?rlkey=xyjipnrgbjywlmh0v9jms7hap&st=vjftla4n&dl=0) · [JK flip-flop](https://www.dropbox.com/scl/fi/p7sggl4kjgs5ksdu6j03x/JK-FLIP-FLOP.mp4?rlkey=1c3ucj2rosgulwsfdf10hmowg&st=b2h7y3n0&dl=0)

## Task 2 · Build a 4-bit synchronous counter

Feed the register outputs back to the adder. The adder continuously computes `Q + 1`, and the four flip-flops store the sum on the same rising edge. Reset to `0000`, check that each pulse advances the count by one, and verify the wrap from `1111` to `0000`.

| Build | Adder | Register | Fixed adder inputs |
|---|---|---|---|
| Two-chip assembly guide | 74HC283 | 74HC175 | B = `0001`, carry-in = 0 |
| Breadboard prototype | 74LS283 | Two 74HC74s | B = `0000`, carry-in = 1 |

Follow the diagram for your build. The **74HC283 and 74HC175** connect directly. The **74LS283 and 74HC74** prototype uses a 4.7 kΩ pull-up on each sum line. Verify the HIGH and LOW levels at the register inputs if you build that version.

**Clock check.** The JK’s button clock worked on its own board, but the counter miscounted when the boards shared that clock. A separate Arduino Uno clock gave one count every two seconds. The exact fault in the shared connection was not isolated. For the Uno test, disconnect the JK clock, connect Uno GND to counter GND, and drive the register clock from D8.

**Demo video** · [4-bit counter](https://www.dropbox.com/scl/fi/nfgxy7tx8wgqtx1nnmg6t/COUNTER.mp4?rlkey=fqo8ha6d9roulryqco7dn5mdg&st=ee2xqmbl&dl=0)

## Publish from `ghpage`

1. Keep this `README.md` at the root of **`main`**.
2. Put the slide package contents at the root of **`ghpage`**, including `index.html`, `styles.css`, `deck.js`, `assets/`, and `.nojekyll`.
3. In **Settings → Pages**, choose **Deploy from a branch**, select **`ghpage`** and **`/ (root)`**, then save. After deployment, open the URL shown in Pages settings.

[GitHub Pages publishing source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

