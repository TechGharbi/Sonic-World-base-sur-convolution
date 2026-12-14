# 🎧 Sonic World

**A convolution-based audio adventure for curious kids.**

Sonic World is an educational game set on a chain of floating islands whose sounds have been damaged. The player listens, observes, diagnoses the problem and repairs each island with magical tools that are really **digital filters**. Under the story, each fixed filter is applied through real **convolution**, so children can see and hear what the mathematics does.

> **Project status:** Concept and design phase. This README describes the game design and the planned implementation. See the [Roadmap](#roadmap) for the next steps.

---

## Table of contents

- [The story](#the-story)
- [Visual preview](#visual-preview)
- [Why this project](#why-this-project)
- [The floating islands](#the-floating-islands)
- [Gameplay loop](#gameplay-loop)
- [How convolution is part of the gameplay](#how-convolution-is-part-of-the-gameplay)
- [Seeing sound](#seeing-sound)
- [Filters as magical tools](#filters-as-magical-tools)
- [Learning objectives](#learning-objectives)
- [Technical approach](#technical-approach)
- [Roadmap](#roadmap)
- [Getting started](#getting-started)
- [Contributing](#contributing)
- [License](#license)

---

## The story

The world of Sonic World is a set of floating islands. Each island has its own inhabitants, atmosphere and characteristic sounds. Sound gives the islands their energy and lets their creatures communicate and live.

A mysterious disturbance has damaged this sound environment. Some islands are covered in noise, others sound muffled, and one is haunted by an unpleasant whistle. The player explores the islands, finds out what is wrong with each sound, and chooses the right filter to restore it. As the sound improves, the island gradually returns to life and its creatures are helped.

## Visual preview

The following screenshots show the game's visual direction, its islands, its guide character Pip, and the sound-processing environment.

### Introduction

![Sonic World introduction](Assets/1.png)

### Main menu

![Sonic World main menu](Assets/2.png)

### The floating islands

**Muffled Island — The Moon Harp**

![Muffled Island](Assets/3.png)

**Whistling Island — The Wind Pipes**

![Whistling Island](Assets/4.png)

**Echo Island — The Echo Bell**

![Echo Island](Assets/5.png)

### Meet Pip

Pip is the little Sound Sprite who guides the player through the adventure and explains the challenges.

![Pip character](Assets/6.png)

### Restoring an island

After the player chooses the appropriate filter, the island's sound and environment return to life.

![Restored island](Assets/7.png)

![Island saved](Assets/8.png)

### Inside the Sound Machine

The player can enter the Sound Machine to discover how a filter transforms an audio signal.

![Inside the Sound Machine](Assets/9.png)

## Why this project

Convolution is usually taught through equations. Sonic World introduces it through **experimentation**: a sound enters a tool, the filter acts on it, and a new sound comes out. The player does not just pick the correct answer. They watch how the chosen filter changes the signal and hear the difference between the original and the processed audio.

- The game uses **prepared audio samples**. Players never need to speak or record their own voice.
- The visuals are computed from the **actual processed audio**, not changed only for decoration.

## The floating islands

| Island | Problem | Tool | What the player learns |
|---|---|---|---|
| **Noisy Island** | Rapid, unwanted variations make the sound hard to hear | Gaussian low-pass filter | A filter can smooth a signal, and convolution applies the filter to the signal |
| **Muffled Island** | Sounds are dull because high-frequency components are weak or missing | High-pass filter | Filters affect different frequency ranges in different ways |
| **Whistling Island** | A strong whistle sits in a narrow frequency band | Notch filter | A filter can target one specific frequency instead of changing the whole sound equally |
| **Echo Island** | Every sound is followed by delayed copies | Echo reduction (advanced) | Real audio problems may need more than a basic filter |

**Honest limits of the tools.** A Gaussian filter helps with some high-frequency noise, but it cannot remove every kind of noise and may soften useful details. Echo cancellation is more complex than a smoothing filter: it generally requires estimating the echo or the system that produced it. Echo Island is therefore an **advanced challenge**. If the project needs to focus strictly on fixed-kernel convolution, it can be replaced by another FIR-filter challenge.

## Gameplay loop

Each island follows the same sequence:

1. **Explore:** arrive and discover that something is wrong.
2. **Listen:** hear the original audio sample.
3. **Observe:** examine its waveform or spectrogram.
4. **Diagnose:** identify the type of audio problem.
5. **Choose:** select a suitable filtering tool.
6. **Apply:** the tool processes the audio using convolution where appropriate.
7. **Compare:** listen to the result and watch the visual changes.
8. **Restore:** if the result is suitable, the island becomes healthy again.

Players are free to try different tools and hear why some choices work better than others.

## How convolution is part of the gameplay

Convolution is the actual processing mechanism behind the filters, not just a word in the story. A digital filter uses a sequence of values called a **kernel** (the filter coefficients), and convolution applies that kernel to the input signal to produce the output signal.

The game turns this into a visual interaction:

1. The player sees the original signal as a moving wave.
2. The selected filter shows its kernel as a small sequence of values or a visual pattern.
3. The kernel moves across the signal, one position at a time.
4. At each position, the multiplication and addition are shown in a simplified way (moving blocks, lights or particles).
5. The resulting values form the processed signal.
6. The player listens to the result and compares it with the original.

Younger players do not need to see equations at every step. More detailed explanations are introduced gradually as they progress.

## Seeing sound

Sound should feel like something that physically exists in the magical world. Visual effects are symbolic, and colors and movements keep the same meaning throughout the game.

- **Waveform (the shape of sound):** a glowing ribbon showing how the signal changes over time. A noisy signal looks irregular, while a smoothed one has fewer rapid variations.
- **Spectrogram (the sound's frequency map):** time on the horizontal axis, frequency on the vertical axis, and color intensity for the energy at each point. On Whistling Island, the whistle appears as a strong horizontal line.
- **Sound particles:** noise as chaotic particles, low frequencies as slow waves, high frequencies as rapidly vibrating particles, and an unwanted tone as a concentrated beam of light.

## Filters as magical tools

| Filter | Magical object | Visual action |
|---|---|---|
| Gaussian low-pass | Soft cloud or magical sieve | Smooths rapid variations in the wave |
| High-pass | Frequency gate or tuning fork | Lets higher-frequency components pass |
| Notch | Frequency-catching ring | Reduces one selected frequency |
| Echo reduction | Echo-catching device | Detects and reduces delayed copies |

The player drags a tool onto the island's sound stream, activates it and watches the transformation. The look of each tool communicates its purpose.

## Learning objectives

By playing, children can gradually discover that:

- A sound can be represented as a digital signal.
- Signals contain different frequency components.
- Audio filters modify signals in different ways.
- A filter's kernel determines how it processes the input.
- Convolution is the operation used to apply many digital filters.
- The result of processing can be both seen and heard.

## Technical approach

Planned pipeline:

1. Load a prepared audio sample.
2. Display its waveform and, where useful, its spectrogram.
3. Let the player select a filter and adjust a simple parameter.
4. Apply the corresponding digital filter to the audio data.
5. Generate the processed audio.
6. Update the visuals from the processed signal.
7. Play the original and processed versions for comparison.

For fixed finite impulse response (FIR) filters, filtering is implemented as convolution. The Gaussian, high-pass and notch challenges use properly designed kernels. Waveforms and spectrograms are computed from the real processed audio.

## Roadmap

The following steps describe the planned development work:

- [ ] Finalize the game structure and island progression.
- [ ] Prepare and validate the original audio samples for each island.
- [ ] Implement the FIR filter kernels and convolution processing.
- [ ] Connect the audio-processing output to waveform and spectrogram visualizations.
- [ ] Implement the filter-selection and audio-comparison interactions.
- [ ] Add feedback, learning explanations and island-restoration states.
- [ ] Test the learning experience and adjust the difficulty for the target age group.

## Getting started

The project is currently in its concept and design phase. The implementation setup and run instructions will be added here once the technology stack and project structure are finalized.

To view the current visual design, browse the screenshots in the [`Assets`](Assets/) directory or scroll through the [Visual preview](#visual-preview) above.

## Contributing

Suggestions and contributions are welcome. If you would like to contribute, please open an issue to discuss the proposed change before submitting a pull request.

## License

A license has not yet been selected for this project.
