import { mkdirSync, writeFileSync } from "node:fs";

const letter = `Hey — I saw you go quiet when your balance dropped from $119 to $56 in one wrong-network send. I did the same in March: $47 gone, 31 refreshes, then sitting on the kitchen floor like the app might apologize.

It won't. But you'll recover. My one lesson is boring and it works: every first send is $1, no exceptions, even when I'm sure. Especially when I'm sure.

You didn't lose your future. You paid for the reminder while the stakes were still small.

Come Sunday. I'll make noodles, you bring the story, we'll laugh before it hardens into shame. You're still who I'd trust with anything — just slower now. Slower is how we stay.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
