# Rewind Nellore Fest

Build the website described in the attached brief (REWIND 2K26 college fest website for Narayana Engineering College, Nellore). Follow the full brief in the attached file.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f4b673ab-dad0-4461-8563-9dace826900c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Google Forms registration

The registration URL is centralized in
`src/components/rewind/site-config.ts` and opens in a new tab from every
registration button. Update `GOOGLE_FORM_URL` there if the organizer changes
the form. All event registration and payment instructions stay in Google
Forms; this website does not collect payment details or process payments.
Registration is individual and costs ₹100 per event.

Event descriptions, rules, participation notes, and coordinator details are
editable placeholders in `src/components/rewind/event-data.ts`. Contact email,
phone, and social URLs can be configured in `src/components/rewind/site-config.ts`.

## Event photography

The event-card photos are stored locally in `public/events/` and cropped to a
consistent landscape size. Seven use Pexels photos under the
[Pexels license](https://www.pexels.com/license/). The SQL image adds a query
editor overlay to a Pexels photo. The Dancing image is Michael Jackson
performing live, photographed by Daniele Dalledonne and licensed under
[CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/); this crop is
shared under the same license. Original photo pages:

- UI/UX Design: https://www.pexels.com/photo/diverse-group-learning-programming-in-computer-lab-30879378/
- CTF: https://www.pexels.com/photo/hacker-coding-on-multiple-monitors-at-night-34258667/
- Rapid Fire: https://www.pexels.com/photo/student-taking-exam-in-classroom-setting-31115182/
- SQL: Break the Query: https://www.pexels.com/photo/a-man-looking-at-a-computer-screen-with-data-6963944/
- Sports + TFI Quiz: https://www.pexels.com/photo/college-students-playing-outdoor-sports-game-35090813/
- Dancing: https://commons.wikimedia.org/wiki/File:Michael_Jackson_(21219021471).jpg
- Movies + Songs + Memes: https://www.pexels.com/photo/photo-of-people-watching-a-movie-in-a-movie-theater-7234291/
- Spot Events: https://www.pexels.com/photo/a-group-of-people-playing-a-board-game-6218137/

## Hero photograph

The hero uses a locally hosted photograph by
[Moses Malik Roldan on Unsplash](https://unsplash.com/photos/red-sports-car-with-headlights-on-in-darkness-8RBH1GD0VkI).
It is available under the [Unsplash License](https://unsplash.com/license).
The original is `public/images/rewind-hero-studio.jpg`; the desktop hero uses a
wide burgundy composition made from that same photograph at
`public/images/rewind-hero-cinematic.jpg`, and mobile uses a portrait
composition at `public/images/rewind-hero-mobile.jpg`.
