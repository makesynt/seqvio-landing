# How to Create an SRT File (With Downloadable Sample)

Download a two-cue SRT sample and learn to write timestamps, fix overlapping subtitles, and export an SRT file that matches your edited video.

## Read one SRT cue

An SRT file is plain text. Each block begins with a number, followed by a start and end timestamp, then the caption text. The timestamps include hours, minutes, seconds, and milliseconds. A comma separates seconds from milliseconds. A blank line separates cues. This caption starts two seconds into playback.

```srt
1
00:00:02,000 --> 00:00:05,200
Start with the chart's date range.
```

Captions for the same language should include speech and any non-speech audio required to understand the video. If a chime tells the viewer that an action succeeded, a timed cue for that sound may matter. See the [W3C captioning guide](https://www.w3.org/WAI/media/av/captions/) for accessibility practices.

## Check three things against the final video

- Check words. Names, units, negation, and specialized terms can change the meaning. Read each cue while listening.
- Check when the caption appears and disappears. If a line hangs over a new scene, examine the cut and the end timestamp.
- Check line breaks on a phone. Break at a phrase boundary where possible and keep a number and its unit together. A player may use its own caption presentation.

If every cue starts too early or late, first check that the MP4 and SRT came from the same version. If the timing diverges after one point, look for a deleted scene or a re-recorded line.

## Export the matching caption track in Seqvio Studio

Produce and review the current cut. Export the MP4, then save the available subtitles through More project actions → Export subtitles SRT. Keep version names paired, such as lesson-v2.mp4 and lesson-v2.srt. If you edit the text file manually, use an editor that can save UTF-8, then check punctuation and line breaks in the player.

Before delivery, load both files in the intended player. Check the opening, a fast line in the middle, and the final cue. Viewers can typically enable the separate track and use the display settings their player provides.

## Download a sample SRT and check common errors

The sample has two ordered cues. Open it in a text editor, replace the sample lines, and keep the .srt extension and UTF-8 encoding when saving. [Download the English SRT sample](@assets/examples/chart-caption.en.srt).

- **The player cannot load the file.** Check for a hidden .txt extension, a comma before milliseconds, two hyphens and a greater-than sign between timestamps, and a blank line between cues.
- **Two captions overlap.** Check whether the earlier cue ends after the next one starts. Use the audio to correct the time first, then check how the line wraps on a phone.
- **Captions drift after a cut.** Find the first cue that loses sync. If you removed a scene or replaced narration at that point, realign the affected cues.

Run the same review on captions exported from Seqvio Studio. [Narration, captions, and export](@docs/export/).
