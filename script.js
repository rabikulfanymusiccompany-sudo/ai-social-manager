
function connectYouTube() {
  alert("YouTube-এর আসল সংযোগ পরবর্তী ধাপে যুক্ত হবে।");
}

function connectFacebook() {
  alert("Facebook-এর আসল সংযোগ পরবর্তী ধাপে যুক্ত হবে।");
}

function connectInstagram() {
  alert("Instagram-এর আসল সংযোগ পরবর্তী ধাপে যুক্ত হবে।");
}

function generateContent() {
  const topic = prompt("কোন বিষয় নিয়ে পোস্ট তৈরি করতে চান?");

  if (!topic || !topic.trim()) {
    return;
  }

  if (!window.ContentManager) {
    alert("Content Manager এখনো প্রস্তুত নয়।");
    return;
  }

  const result = ContentManager.createPost(topic, "bn");

  if (result.success) {
    alert(
      "শিরোনাম:\n" + result.title +
      "\n\nবর্ণনা:\n" + result.description +
      "\n\nহ্যাশট্যাগ:\n" + result.hashtags.join(" ")
    );
  } else {
    alert(result.message);
  }
}

document.addEventListener("DOMContentLoaded", function() {
  console.log("AI Social Manager Ready");
});
