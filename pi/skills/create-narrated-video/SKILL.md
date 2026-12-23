--- 
skill: create-narrated-video
description: The skill for generating narrated videos.
---

# Overview

This document should offer guidance, not for how to create a good video, but for what a good video should look like.

A good video should:

- Include dynamic text elements that move around the screen so they remain engaging. In other words, they should heavily involve kinetic typography.
    - Text elements should be styled minimalistically and with strong typographic hierarchy. Important words should FEEL important.
- On-screen text should mirror narration.
- Show AND tell.
- Tell a story.
- Use expressive camera movement.

A bad video:

- Uses static images instead of dynamic or moving elements.
- Repeats itself. 
- Reuses the same elements several times.

Always review the video yourself and iterate before you declare it "done".

## Tips:

Here are some tips for how to excel at some relevant tasks:

- If an audio file is provided that offers audible narration, you may propose cleaning it up using the Sidon neural speech restoration model.
    - If that model is not already available on the system, your proposal should include placing it in a temporary directory.
    - If, in the audio file, the primary speaker repeats himself seemingly to correct his pronunciation, remove all but the last complete repetition.
    - Remove unnecessary empty segments of audio.
    - Match text and movement precisely to the exact words and cadence of the primary speaker.
- If the video has a primary speaker, ask for that person's script.
- Use Blender wherever possible.
- If Blender is not available, use JavaScript to generate the primary video elements, including text, iconography, and motion.
- Make sure it is clear what the target audience 

## References

You may use these videos as inspiration:

- https://www.youtube.com/watch?v=TDC7eVrkduY
- https://www.youtube.com/watch?v=DVnOD8TsAwQ
- https://www.youtube.com/watch?v=_PU49-_qQoI
