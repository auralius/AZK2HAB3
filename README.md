# AZK2HAB3 · Teknik Digital

Breadboard laboratory exercises on a **master–slave JK flip-flop** and a **4-bit synchronous up-counter**.

__URL: https://auralius.github.io/AZK2HAB3/__

## Lab slides

Open the live slide deck from **Deployments → github-pages** in the repository. The deck includes the wiring diagrams, parts lists, three demo videos, and an interactive counter. The slide source is on the `ghpage` branch. To view that copy locally, check out `ghpage` and open `index.html`.

## Task 1 · Master–slave JK flip-flop

1. **Independent D latches.** Assign separate D and Enable switches to each latch. Verify that Q follows D while Enable is HIGH and holds its last value while Enable is LOW.
2. **Clock and latch integration.** The pushbutton drives a 47 kΩ / 100 nF RC network. The first 74HC14 Schmitt-trigger inverter generates a rising CLK edge on press. The second generates CLK′ for the master latch. Verify the master–slave circuit as a D flip-flop before adding the J/K logic.
3. **J/K feedback.** Use a 74HC08 and 74HC32 to generate the master input `D = JQ′ + K′Q` from the slave outputs. Initialize with J = 0 and K = 1, then verify hold, reset, set, and one toggle per press.

| J | K | Q on a rising clock edge |
|---|---|---|
| 0 | 0 | Hold |
| 0 | 1 | Reset to 0 |
| 1 | 0 | Set to 1 |
| 1 | 1 | Toggle |

**Demo videos** · [D latch](https://www.dropbox.com/scl/fi/1opeysl7clk10nckt1b0a/D_Latch_Narrated.mp4?rlkey=xyjipnrgbjywlmh0v9jms7hap&st=vjftla4n&dl=0) · [JK flip-flop](https://www.dropbox.com/scl/fi/p7sggl4kjgs5ksdu6j03x/JK-FLIP-FLOP.mp4?rlkey=1c3ucj2rosgulwsfdf10hmowg&st=b2h7y3n0&dl=0)

## Task 2 · 4-bit synchronous counter

Feed the register outputs back to the adder. The adder continuously computes `Q + 1`, and the four flip-flops store the sum on the same rising edge. Reset to `0000`, verify one increment per pulse, and confirm rollover at `1111`.

| Build | Adder | Register | Fixed adder inputs |
|---|---|---|---|
| Two-chip assembly guide | 74HC283 | 74HC175 | B = `0001`, carry-in = 0 |
| Breadboard prototype | 74LS283 | Two 74HC74s | B = `0000`, carry-in = 1 |

Use the wiring diagram for the selected ICs. The **74HC283 and 74HC175** connect directly. The **74LS283 and 74HC74** prototype uses a 4.7 kΩ pull-up on each sum line. Verify the HIGH and LOW levels at the register inputs when assembling the prototype.

**Clock diagnostics.** The JK operated correctly in isolation. The counter exhibited counting errors with the shared clock. A separate Arduino Uno clock produced one count every two seconds. The cause of the shared-clock errors remains unconfirmed.

**Demo video** · [4-bit counter](https://www.dropbox.com/scl/fi/nfgxy7tx8wgqtx1nnmg6t/COUNTER.mp4?rlkey=fqo8ha6d9roulryqco7dn5mdg&st=ee2xqmbl&dl=0)

## Arduino Uno clock wiring

**Arduino Uno GND must be connected to the counter GND rail.** The shared 0 V reference allows the register to interpret the clock voltage at D8.

```mermaid
flowchart LR
    subgraph uno["Arduino Uno"]
        d8["D8"]
        ugnd["GND"]
    end
    subgraph counter["Counter breadboard"]
        clk["Register CLK"]
        cgnd["GND rail"]
    end
    d8 -->|Clock pulses| clk
    ugnd ---|Required ground jumper| cgnd
```

| Register | Connect Uno D8 to |
|---|---|
| One 74HC175 | U2 pin 9 |
| Two 74HC74s | The shared CLK net at pins 3 and 11 on both chips |

Power off before rewiring. Disconnect the JK clock output and remove any temporary CLK-to-GND test jumper. Keep the counter on its existing 5 V supply. The slide deck includes the Uno sketch for one pulse every two seconds.

## Logisim Evolution simulation

The project includes basic memory, SR and D latches, and a JK flip-flop.

1. Install [Logisim Evolution](https://github.com/logisim-evolution/logisim-evolution/releases).
2. [Download `sequential_circuit.circ`](https://www.dropbox.com/scl/fi/52kysw2j9iqqqibx9x5av/sequential_circuit.circ?rlkey=6aw6ibi6kxgxzgnbwa18ipcqk&st=h3kvwdkc&dl=1).
3. In Logisim Evolution, choose **File → Open** and select the circuit file.

## GitHub Pages deployment

1. Keep this `README.md` at the root of **`main`**.
2. Put the slide package contents at the root of **`ghpage`**, including `index.html`, `styles.css`, `deck.js`, `assets/`, and `.nojekyll`.
3. In **Settings → Pages**, choose **Deploy from a branch**, select **`ghpage`** and **`/ (root)`**, then save. After deployment, open the URL shown in Pages settings.

[GitHub Pages publishing source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
