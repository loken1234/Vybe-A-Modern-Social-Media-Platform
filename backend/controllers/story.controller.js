import uploadOnCloudinary from "../config/cloudinary.js";
import Story from "../models/story.model.js";
import User from "../models/user.model.js";

export const uploadStory = async (req, res) => {
  try {

    const user = await User.findById(req.userId);

    if (user.story) {
      await Story.findOneAndDelete(user.story);
      user.story = null;
    }

    const { mediaType } = req.body;

    let media;

    if (req.file) {

      media = await uploadOnCloudinary(req.file.path);

    } else {

      return res.status(400).json({ message: "media is required !" });

    }

    const story = await Story.create({
      mediaType,
      media,
      author: req.userId
    });

    user.story = story._id;

    await user.save();

    const populatedStory = await Story.findById(story._id).populate("author", "profileImage userName name").populate("viewers", "profileImage userName name");

    return res.status(201).json({ populatedStory });

  } catch (error) {

    return res.status(500).json({ message: `upload story error ${error} !` });

  }
}

export const viewStory = async (req, res) => {
  try {

    const storyId = req.params.storyId;

    const story = await Story.findById(storyId);

    if (!story) {
      return res.status(400).json({ message: "story not found !" });
    }

    const viewersIds = story.viewers.map(id => id.toString());

    if (!viewersIds.includes(req.userId.toString())) {
      story.viewers.push(req.userId);
      await story.save();
    }

    const populatedStory = await Story.findById(storyId).populate("author", "profileImage userName name").populate("viewers", "profileImage userName name");

    return res.status(200).json({ populatedStory });

  } catch (error) {
    return res.status(500).json({ message: `story view error ${error} !` });
  }
}

export const getStoryByUserName = async (req, res) => {
  try {
    const userName = req.params.userName;

    const user = await User.findOne({ userName });
    if (!user) {
      return res.status(400).json({ message: "user not found !" });
    }

    const story = await Story.find({
      author: user._id
    }).populate("author", "profileImage userName name").populate("viewers", "profileImage userName name");
    console.log(userName);
    return res.status(200).json(story);

  } catch (error) {


    return res.status(500).json({ message: `story get by username error ${error} !` });
  }
}

export const getAllStories = async (req, res) => {
  try {
  
    const currentUser = await User.findById(req.userId);

    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const followingIds = currentUser.following || [];

    const stories = await Story.find({

      //// author: { $in: [...followingIds, req.userId] }

    })
      .populate("viewers author")
      .sort({ createdAt: -1 });

    return res.status(200).json(stories);
  } catch (error) {
    return res.status(500).json({ message: "All story get error !" });
  }
};

