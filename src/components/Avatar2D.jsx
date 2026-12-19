import { forwardRef, useImperativeHandle } from "react";
import avatarWave from "../assets/poses/avatar-wave.png";
import avatarPoint from "../assets/poses/avatar-point.png";
import avatarThumbsup from "../assets/poses/avatar-thumbsup.png";
import avatarThinking from "../assets/poses/avatar-thinking.png";
import avatarEnvelope from "../assets/poses/avatar-envelope.png";

// Five real illustrated poses of Sakshi (same outfit/art style), each
// cropped to its own content box — so the image swapped in per section is
// genuine art, not a CSS trick layered on a single picture.
const POSE_IMAGES = {
  wave: avatarWave,
  point: avatarPoint,
  thumbsup: avatarThumbsup,
  thinking: avatarThinking,
  envelope: avatarEnvelope,
};

// A nominal width/height ratio for the container — close to the poses' own
// aspect ratios. Each image is then letterboxed into this box with
// object-fit: contain, anchored to the bottom, so switching poses keeps her
// feet planted at the same spot instead of jumping around as the exact
// image aspect ratio varies pose to pose.
const ASPECT = 0.4;

// A flat illustration with just one kind of movement left: a continuous,
// gentle idle float (see .avatar2d-float in index.css) so she's never a
// fully static picture. No turn-around, no drag, no click/hover spin, no
// greeting bounce — `ref.wave()` is kept as a no-op callback hook only, so
// anything elsewhere on the page that calls it (the hero's "replay
// greeting" button, the section-change effect) keeps working without
// triggering any visible animation.
const Avatar2D = forwardRef(function Avatar2D({ size = 160, onGreet, pose = "wave" }, ref) {
  useImperativeHandle(ref, () => ({ wave: () => onGreet && onGreet() }), [onGreet]);

  const width = size;
  const height = Math.round(size / ASPECT);

  return (
    <div className="select-none" style={{ width, height }}>
      <div className="avatar2d-float h-full w-full">
        <img
          src={POSE_IMAGES[pose] || POSE_IMAGES.wave}
          alt="Sakshi"
          draggable={false}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "50% 100%",
            filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.4))",
          }}
        />
      </div>
    </div>
  );
});

export default Avatar2D;
