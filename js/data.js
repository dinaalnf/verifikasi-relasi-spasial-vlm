const DATA = [
{
"id": "2390094",
"w": 500,
"h": 332,
"tanya": "Is the woman to the right or to the left of the girl?",
"subjek": "woman",
"objek": "girl",
"asli": "right",
"qwen": "left",
"s": [
167.7,
106.6,
239.9,
270.8
],
"o": [
167.6,
106.4,
240.4,
270.7
],
"sGqa": [
239,
120,
334,
270
],
"oGqa": [
169,
105,
240,
274
]
},
{
"id": "2320242",
"w": 500,
"h": 375,
"tanya": "Is the curtain to the left or to the right of the lamp?",
"subjek": "curtain",
"objek": "lamp",
"asli": "left",
"qwen": "left",
"s": [
108.5,
69.4,
414.5,
200.7
],
"o": [
442.5,
59.6,
479.9,
98.8
],
"sGqa": [
175,
72,
413,
194
],
"oGqa": [
443,
60,
480,
99
]
},
{
"id": "2382485",
"w": 500,
"h": 375,
"tanya": "Is the man to the right or to the left of the bike?",
"subjek": "man",
"objek": "bike",
"asli": "right",
"qwen": "right",
"s": [
259.1,
67.1,
438.8,
373.6
],
"o": [
0.3,
173.9,
242.0,
374.4
],
"sGqa": [
236,
67,
438,
375
],
"oGqa": [
0,
174,
243,
376
]
},
{
"id": "2399104",
"w": 500,
"h": 334,
"tanya": "Is the old person to the right or to the left of the kids?",
"subjek": "old person",
"objek": "kids",
"asli": "left",
"qwen": "left",
"s": [
188.7,
119.2,
276.2,
271.7
],
"o": [
189.3,
120.3,
275.9,
271.3
],
"sGqa": [
8,
41,
108,
290
],
"oGqa": [
188,
60,
459,
323
]
},
{
"id": "2380421",
"w": 500,
"h": 331,
"tanya": "Is the man to the left or to the right of the banana?",
"subjek": "man",
"objek": "banana",
"asli": "left",
"qwen": "left",
"s": [
197.1,
115.6,
305.5,
286.6
],
"o": null,
"sGqa": [
193,
115,
308,
288
],
"oGqa": [
291,
270,
335,
290
]
},
{
"id": "1159654",
"w": 683,
"h": 1024,
"tanya": "Is the yellow bottle to the right or to the left of the bowl?",
"subjek": "yellow bottle",
"objek": "bowl",
"asli": "left",
"qwen": "left",
"s": [
244.4,
250.7,
266.5,
329.2
],
"o": [
546.1,
378.9,
624.8,
419.3
],
"sGqa": [
246,
251,
267,
330
],
"oGqa": [
273,
296,
316,
324
]
},
{
"id": "2380261",
"w": 500,
"h": 333,
"tanya": "Is the person to the left or to the right of the bananas in the top of the picture?",
"subjek": "person",
"objek": "bananas in the top of the picture",
"asli": "right",
"qwen": "left",
"s": [
358.0,
0.4,
499.5,
332.6
],
"o": [
17.7,
1.9,
462.5,
289.2
],
"sGqa": [
352,
2,
499,
325
],
"oGqa": [
352,
2,
499,
325
]
},
{
"id": "2379466",
"w": 500,
"h": 375,
"tanya": "Is the man to the right or to the left of the girl?",
"subjek": "man",
"objek": "girl",
"asli": "left",
"qwen": "left",
"s": [
76.1,
56.2,
310.4,
333.1
],
"o": [
180.4,
62.1,
333.9,
347.6
],
"sGqa": [
313,
58,
407,
359
],
"oGqa": [
392,
73,
477,
323
]
},
{
"id": "2355636",
"w": 500,
"h": 375,
"tanya": "Is the bus to the right or to the left of the motorcycle in the image?",
"subjek": "bus",
"objek": "motorcycle in the image",
"asli": "right",
"qwen": "left",
"s": [
113.4,
121.3,
364.9,
248.1
],
"o": [
26.9,
171.9,
90.4,
233.9
],
"sGqa": [
124,
120,
364,
250
],
"oGqa": [
26,
188,
89,
232
]
},
{
"id": "2409624",
"w": 500,
"h": 500,
"tanya": "Is the tennis ball to the right or to the left of the racket?",
"subjek": "tennis ball",
"objek": "racket",
"asli": "left",
"qwen": "left",
"s": [
66.3,
281.5,
92.7,
305.5
],
"o": [
195.4,
237.6,
327.7,
357.5
],
"sGqa": [
67,
281,
94,
307
],
"oGqa": [
196,
237,
331,
358
]
},
{
"id": "1592713",
"w": 1024,
"h": 768,
"tanya": "Is the woman to the right or to the left of the chair?",
"subjek": "woman",
"objek": "chair",
"asli": "left",
"qwen": "left",
"s": [
104.1,
18.1,
694.0,
685.2
],
"o": [
848.3,
405.6,
1023.4,
625.7
],
"sGqa": [
118,
23,
670,
651
],
"oGqa": [
850,
406,
1024,
625
]
},
{
"id": "2405244",
"w": 500,
"h": 375,
"tanya": "Is the woman to the left or to the right of the train?",
"subjek": "woman",
"objek": "train",
"asli": "right",
"qwen": "right",
"s": [
312.1,
244.7,
358.4,
373.0
],
"o": [
0.7,
229.1,
431.8,
280.6
],
"sGqa": [
351,
248,
373,
312
],
"oGqa": [
2,
233,
278,
276
]
},
{
"id": "2382923",
"w": 500,
"h": 375,
"tanya": "Is the umpire to the right or to the left of the catcher?",
"subjek": "umpire",
"objek": "catcher",
"asli": "right",
"qwen": "right",
"s": [
353.3,
134.7,
428.2,
280.4
],
"o": [
220.8,
152.9,
365.6,
283.5
],
"sGqa": [
355,
135,
427,
279
],
"oGqa": [
221,
154,
363,
282
]
},
{
"id": "2389372",
"w": 500,
"h": 375,
"tanya": "Is the blue box to the right or to the left of the couch?",
"subjek": "blue box",
"objek": "couch",
"asli": "right",
"qwen": "right",
"s": [
244.2,
214.7,
305.9,
250.4
],
"o": [
0.4,
180.2,
195.3,
367.1
],
"sGqa": [
244,
217,
306,
251
],
"oGqa": [
0,
181,
195,
327
]
},
{
"id": "2355196",
"w": 500,
"h": 375,
"tanya": "Is the woman to the right or to the left of the horse?",
"subjek": "woman",
"objek": "horse",
"asli": "right",
"qwen": "right",
"s": [
266.0,
27.3,
493.9,
374.1
],
"o": [
0.1,
26.6,
287.3,
374.7
],
"sGqa": [
269,
28,
497,
374
],
"oGqa": [
0,
26,
286,
374
]
},
{
"id": "1262",
"w": 561,
"h": 425,
"tanya": "Is the computer monitor to the left or to the right of the man?",
"subjek": "computer monitor",
"objek": "man",
"asli": "right",
"qwen": "left",
"s": [
68.8,
220.2,
148.9,
306.6
],
"o": [
436.9,
216.5,
559.5,
361.6
],
"sGqa": [
377,
223,
446,
286
],
"oGqa": [
144,
231,
265,
352
]
},
{
"id": "2405514",
"w": 500,
"h": 333,
"tanya": "Is the man to the left or to the right of the rope?",
"subjek": "man",
"objek": "rope",
"asli": "right",
"qwen": "right",
"s": [
136.6,
3.3,
208.2,
103.8
],
"o": [
19.7,
19.4,
78.3,
114.4
],
"sGqa": [
136,
7,
213,
109
],
"oGqa": [
24,
35,
79,
115
]
},
{
"id": "2415204",
"w": 333,
"h": 500,
"tanya": "Is the glass bottle to the right or to the left of the fork?",
"subjek": "glass bottle",
"objek": "fork",
"asli": "right",
"qwen": "right",
"s": [
295.5,
226.1,
331.9,
338.4
],
"o": [
128.3,
306.6,
240.5,
333.3
],
"sGqa": [
296,
222,
332,
345
],
"oGqa": [
128,
308,
241,
330
]
},
{
"id": "2393602",
"w": 500,
"h": 375,
"tanya": "Is the woman to the right or to the left of the candle?",
"subjek": "woman",
"objek": "candle",
"asli": "left",
"qwen": "left",
"s": [
270.8,
118.9,
431.2,
374.0
],
"o": [
449.3,
284.0,
459.6,
299.6
],
"sGqa": [
274,
120,
426,
374
],
"oGqa": [
446,
283,
459,
300
]
},
{
"id": "2399798",
"w": 500,
"h": 375,
"tanya": "Is the stove to the left or to the right of the woman?",
"subjek": "stove",
"objek": "woman",
"asli": "left",
"qwen": "left",
"s": null,
"o": [
333.7,
109.1,
499.2,
340.9
],
"sGqa": [
56,
268,
233,
296
],
"oGqa": [
290,
107,
497,
342
]
},
{
"id": "2315718",
"w": 500,
"h": 374,
"tanya": "Is the red bag to the left or to the right of the blanket?",
"subjek": "red bag",
"objek": "blanket",
"asli": "left",
"qwen": "left",
"s": [
15.4,
159.9,
36.9,
179.7
],
"o": [
136.4,
60.5,
164.1,
124.2
],
"sGqa": [
15,
159,
38,
178
],
"oGqa": [
86,
138,
123,
184
]
},
{
"id": "2397341",
"w": 500,
"h": 375,
"tanya": "Is the empty chair to the right or to the left of the lady?",
"subjek": "empty chair",
"objek": "lady",
"asli": "right",
"qwen": "right",
"s": [
371.0,
193.9,
450.7,
278.2
],
"o": [
259.6,
110.9,
319.8,
304.9
],
"sGqa": [
375,
198,
446,
278
],
"oGqa": [
266,
112,
318,
305
]
},
{
"id": "2402230",
"w": 334,
"h": 500,
"tanya": "Is the cup to the right or to the left of the plate?",
"subjek": "cup",
"objek": "plate",
"asli": "right",
"qwen": "right",
"s": [
227.5,
296.4,
289.7,
402.3
],
"o": [
77.9,
311.3,
191.5,
371.5
],
"sGqa": [
221,
281,
291,
416
],
"oGqa": [
78,
303,
194,
371
]
},
{
"id": "2400251",
"w": 500,
"h": 375,
"tanya": "Is the colorful blanket to the right or to the left of the laptop?",
"subjek": "colorful blanket",
"objek": "laptop",
"asli": "right",
"qwen": "right",
"s": [
370.9,
70.1,
437.5,
130.2
],
"o": [
87.7,
0.6,
398.2,
285.3
],
"sGqa": [
371,
77,
441,
130
],
"oGqa": [
88,
0,
395,
284
]
},
{
"id": "2331965",
"w": 500,
"h": 378,
"tanya": "Is the large appliance to the left or to the right of the drawer?",
"subjek": "large appliance",
"objek": "drawer",
"asli": "left",
"qwen": "left",
"s": [
25.8,
174.4,
177.9,
337.9
],
"o": [
77.2,
288.5,
206.4,
338.7
],
"sGqa": [
28,
172,
175,
339
],
"oGqa": [
204,
275,
303,
315
]
},
{
"id": "2391939",
"w": 500,
"h": 293,
"tanya": "Is the fence to the left or to the right of the cars that are shown in the scene?",
"subjek": "fence",
"objek": "cars that are shown in the scene",
"asli": "left",
"qwen": "left",
"s": [
4.7,
170.7,
158.5,
291.7
],
"o": [
178.9,
117.1,
294.9,
198.8
],
"sGqa": [
0,
122,
79,
185
],
"oGqa": [
197,
142,
220,
185
]
},
{
"id": "2323816",
"w": 500,
"h": 279,
"tanya": "Is the kid to the left or to the right of the skis?",
"subjek": "kid",
"objek": "skis",
"asli": "right",
"qwen": "right",
"s": [
4.5,
221.1,
22.6,
269.4
],
"o": [
267.1,
243.2,
291.2,
248.1
],
"sGqa": [
271,
207,
286,
245
],
"oGqa": [
219,
233,
243,
236
]
},
{
"id": "2342151",
"w": 500,
"h": 399,
"tanya": "Is the mirror to the right or to the left of the faucet?",
"subjek": "mirror",
"objek": "faucet",
"asli": "right",
"qwen": "right",
"s": [
350.0,
42.4,
499.7,
245.6
],
"o": [
168.0,
171.3,
175.8,
209.0
],
"sGqa": [
299,
43,
499,
248
],
"oGqa": [
168,
173,
174,
210
]
},
{
"id": "2383984",
"w": 500,
"h": 472,
"tanya": "Is the white vase to the left or to the right of the sofa?",
"subjek": "white vase",
"objek": "sofa",
"asli": "right",
"qwen": "right",
"s": [
232.3,
227.0,
253.4,
268.9
],
"o": [
0.1,
200.9,
242.7,
467.7
],
"sGqa": [
233,
231,
252,
269
],
"oGqa": [
0,
199,
241,
472
]
},
{
"id": "2375757",
"w": 500,
"h": 357,
"tanya": "Is the pillow to the left or to the right of the tray?",
"subjek": "pillow",
"objek": "tray",
"asli": "left",
"qwen": "left",
"s": [
115.5,
201.4,
198.1,
270.1
],
"o": [
150.3,
65.1,
259.8,
183.2
],
"sGqa": [
16,
79,
90,
137
],
"oGqa": [
197,
97,
251,
137
]
},
{
"id": "2374021",
"w": 500,
"h": 332,
"tanya": "Is the remote to the left or to the right of the couch?",
"subjek": "remote",
"objek": "couch",
"asli": "left",
"qwen": "left",
"s": [
313.5,
213.1,
348.0,
223.1
],
"o": [
335.6,
102.7,
499.7,
331.3
],
"sGqa": [
308,
212,
349,
223
],
"oGqa": [
334,
101,
496,
330
]
},
{
"id": "2355088",
"w": 500,
"h": 400,
"tanya": "Is the guy to the left or to the right of the chair?",
"subjek": "guy",
"objek": "chair",
"asli": "right",
"qwen": "right",
"s": [
326.7,
105.9,
499.9,
398.7
],
"o": [
16.2,
66.8,
249.0,
399.7
],
"sGqa": [
329,
107,
500,
400
],
"oGqa": [
2,
65,
277,
399
]
},
{
"id": "2388658",
"w": 500,
"h": 375,
"tanya": "Is the picture of the city to the left or to the right of the chair?",
"subjek": "picture of the city",
"objek": "chair",
"asli": "right",
"qwen": "right",
"s": [
5.4,
3.4,
494.8,
369.2
],
"o": [
0.3,
68.9,
134.6,
372.1
],
"sGqa": [
58,
0,
500,
145
],
"oGqa": [
0,
70,
92,
200
]
},
{
"id": "2345261",
"w": 410,
"h": 500,
"tanya": "Is the skateboarder to the right or to the left of the skateboard?",
"subjek": "skateboarder",
"objek": "skateboard",
"asli": "left",
"qwen": "left",
"s": [
100.7,
0.7,
303.7,
454.8
],
"o": [
123.6,
335.3,
302.0,
460.8
],
"sGqa": [
89,
416,
107,
442
],
"oGqa": [
118,
335,
302,
459
]
},
{
"id": "2377823",
"w": 500,
"h": 308,
"tanya": "Is the book to the right or to the left of the blanket?",
"subjek": "book",
"objek": "blanket",
"asli": "right",
"qwen": "right",
"s": [
251.7,
83.3,
499.4,
265.8
],
"o": [
0.9,
0.6,
498.7,
306.9
],
"sGqa": [
302,
66,
436,
228
],
"oGqa": [
9,
86,
362,
306
]
},
{
"id": "2405907",
"w": 500,
"h": 375,
"tanya": "Is the sandwich to the right or to the left of the bowl?",
"subjek": "sandwich",
"objek": "bowl",
"asli": "right",
"qwen": "right",
"s": [
266.1,
146.2,
457.9,
315.8
],
"o": [
0.2,
71.1,
228.6,
281.2
],
"sGqa": [
264,
150,
469,
316
],
"oGqa": [
0,
71,
230,
267
]
},
{
"id": "2401635",
"w": 500,
"h": 375,
"tanya": "Is the black suitcase to the left or to the right of the bed?",
"subjek": "black suitcase",
"objek": "bed",
"asli": "left",
"qwen": "left",
"s": [
0.9,
156.7,
54.3,
282.0
],
"o": [
107.8,
116.2,
499.2,
374.5
],
"sGqa": [
0,
157,
53,
281
],
"oGqa": [
122,
153,
491,
375
]
},
{
"id": "2388049",
"w": 500,
"h": 375,
"tanya": "Is the black book to the right or to the left of the person?",
"subjek": "black book",
"objek": "person",
"asli": "right",
"qwen": "right",
"s": [
428.5,
314.3,
498.5,
373.2
],
"o": [
0.4,
32.9,
371.9,
374.5
],
"sGqa": [
438,
317,
499,
368
],
"oGqa": [
0,
34,
368,
375
]
},
{
"id": "2392875",
"w": 375,
"h": 500,
"tanya": "Is the white onion to the left or to the right of the cheese?",
"subjek": "white onion",
"objek": "cheese",
"asli": "right",
"qwen": "left",
"s": [
0.4,
214.7,
347.7,
416.4
],
"o": null,
"sGqa": [
149,
330,
202,
416
],
"oGqa": [
0,
318,
154,
486
]
},
{
"id": "2411633",
"w": 500,
"h": 485,
"tanya": "Is the man to the left or to the right of the woman?",
"subjek": "man",
"objek": "woman",
"asli": "right",
"qwen": "right",
"s": [
188.6,
65.9,
254.4,
265.2
],
"o": [
112.9,
87.0,
200.5,
244.3
],
"sGqa": [
191,
80,
251,
263
],
"oGqa": [
116,
90,
200,
238
]
},
{
"id": "2410753",
"w": 500,
"h": 375,
"tanya": "Is the mouse pad to the left or to the right of the chair?",
"subjek": "mouse pad",
"objek": "chair",
"asli": "left",
"qwen": "left",
"s": [
299.5,
300.7,
369.9,
326.3
],
"o": [
418.8,
269.7,
499.6,
374.5
],
"sGqa": [
298,
300,
372,
326
],
"oGqa": [
420,
270,
493,
375
]
},
{
"id": "2370086",
"w": 500,
"h": 375,
"tanya": "Is the box to the right or to the left of the bowl?",
"subjek": "box",
"objek": "bowl",
"asli": "right",
"qwen": "right",
"s": [
250.8,
73.3,
353.2,
143.2
],
"o": [
256.4,
138.2,
310.8,
174.0
],
"sGqa": [
318,
52,
476,
223
],
"oGqa": [
254,
131,
311,
177
]
},
{
"id": "2335127",
"w": 500,
"h": 375,
"tanya": "Is the picture to the right or to the left of the man?",
"subjek": "picture",
"objek": "man",
"asli": "left",
"qwen": "left",
"s": [
64.5,
15.2,
443.8,
341.5
],
"o": [
207.2,
81.2,
352.5,
312.6
],
"sGqa": [
93,
92,
109,
125
],
"oGqa": [
206,
83,
351,
313
]
},
{
"id": "2382716",
"w": 500,
"h": 375,
"tanya": "Is the woman to the left or to the right of the mug?",
"subjek": "woman",
"objek": "mug",
"asli": "right",
"qwen": "right",
"s": [
352.2,
13.8,
499.1,
219.3
],
"o": [
329.6,
249.4,
373.4,
312.1
],
"sGqa": [
309,
0,
409,
168
],
"oGqa": [
234,
93,
258,
133
]
},
{
"id": "2368981",
"w": 500,
"h": 500,
"tanya": "Is the woman to the left or to the right of the boat?",
"subjek": "woman",
"objek": "boat",
"asli": "left",
"qwen": "left",
"s": [
257.5,
107.5,
408.1,
493.9
],
"o": null,
"sGqa": [
93,
150,
225,
453
],
"oGqa": [
164,
128,
354,
197
]
},
{
"id": "2359816",
"w": 500,
"h": 333,
"tanya": "Is the brown bag to the right or to the left of the bench?",
"subjek": "brown bag",
"objek": "bench",
"asli": "left",
"qwen": "left",
"s": [
24.5,
0.6,
321.3,
256.9
],
"o": [
374.0,
134.8,
473.7,
210.0
],
"sGqa": [
23,
0,
302,
258
],
"oGqa": [
297,
135,
473,
206
]
},
{
"id": "2317835",
"w": 334,
"h": 500,
"tanya": "Is the silver mirror to the left or to the right of the picture?",
"subjek": "silver mirror",
"objek": "picture",
"asli": "right",
"qwen": "left",
"s": [
120.4,
182.3,
167.7,
250.0
],
"o": [
0.2,
74.6,
62.8,
227.0
],
"sGqa": [
122,
184,
168,
250
],
"oGqa": [
0,
75,
65,
226
]
},
{
"id": "2338562",
"w": 500,
"h": 334,
"tanya": "Is the man to the left or to the right of the chair?",
"subjek": "man",
"objek": "chair",
"asli": "right",
"qwen": "left",
"s": [
72.9,
11.9,
195.2,
331.4
],
"o": [
32.7,
156.8,
105.7,
333.5
],
"sGqa": [
71,
12,
191,
333
],
"oGqa": [
33,
156,
102,
334
]
},
{
"id": "2359285",
"w": 500,
"h": 281,
"tanya": "Is the silver car to the left or to the right of the van?",
"subjek": "silver car",
"objek": "van",
"asli": "right",
"qwen": "left",
"s": [
1.1,
6.1,
260.2,
148.3
],
"o": [
434.0,
0.1,
499.7,
63.9
],
"sGqa": [
306,
8,
384,
47
],
"oGqa": [
265,
13,
304,
26
]
},
{
"id": "2324084",
"w": 500,
"h": 375,
"tanya": "Is the coffee maker to the left or to the right of the tap?",
"subjek": "coffee maker",
"objek": "tap",
"asli": "right",
"qwen": "right",
"s": [
365.5,
223.3,
410.1,
281.9
],
"o": null,
"sGqa": [
367,
225,
409,
280
],
"oGqa": [
261,
233,
318,
255
]
},
{
"id": "2374813",
"w": 500,
"h": 375,
"tanya": "Is the screen to the right or to the left of the chair?",
"subjek": "screen",
"objek": "chair",
"asli": "left",
"qwen": "left",
"s": [
204.5,
72.4,
416.5,
214.7
],
"o": [
405.1,
116.9,
499.6,
276.8
],
"sGqa": [
204,
71,
418,
213
],
"oGqa": [
406,
117,
500,
275
]
},
{
"id": "2372749",
"w": 333,
"h": 500,
"tanya": "Is the man to the left or to the right of the box?",
"subjek": "man",
"objek": "box",
"asli": "left",
"qwen": "left",
"s": [
27.3,
339.6,
72.6,
412.5
],
"o": [
138.5,
370.6,
150.9,
394.9
],
"sGqa": [
27,
340,
72,
412
],
"oGqa": [
137,
368,
150,
399
]
},
{
"id": "2359174",
"w": 500,
"h": 375,
"tanya": "Is the man to the right or to the left of the telephone?",
"subjek": "man",
"objek": "telephone",
"asli": "left",
"qwen": "left",
"s": [
0.8,
0.5,
294.4,
373.8
],
"o": [
189.6,
149.5,
320.0,
227.4
],
"sGqa": [
0,
0,
294,
375
],
"oGqa": [
373,
339,
429,
369
]
},
{
"id": "2317151",
"w": 333,
"h": 500,
"tanya": "Is the car to the right or to the left of the can?",
"subjek": "car",
"objek": "can",
"asli": "left",
"qwen": "left",
"s": [
55.7,
371.5,
102.1,
404.3
],
"o": [
88.3,
399.3,
105.3,
431.6
],
"sGqa": [
0,
372,
46,
403
],
"oGqa": [
120,
385,
128,
403
]
},
{
"id": "2323091",
"w": 500,
"h": 375,
"tanya": "Is the lamp to the left or to the right of the pillows?",
"subjek": "lamp",
"objek": "pillows",
"asli": "right",
"qwen": "right",
"s": [
420.1,
109.6,
484.3,
216.0
],
"o": [
364.9,
172.5,
414.1,
195.1
],
"sGqa": [
418,
111,
482,
216
],
"oGqa": [
359,
145,
435,
196
]
},
{
"id": "2361801",
"w": 500,
"h": 375,
"tanya": "Is the batter to the right or to the left of the catcher?",
"subjek": "batter",
"objek": "catcher",
"asli": "right",
"qwen": "right",
"s": [
224.7,
134.7,
312.9,
275.8
],
"o": [
75.8,
187.4,
167.6,
280.9
],
"sGqa": [
227,
136,
312,
274
],
"oGqa": [
75,
188,
167,
280
]
},
{
"id": "2387101",
"w": 333,
"h": 500,
"tanya": "Is the large towel to the right or to the left of the shower curtain?",
"subjek": "large towel",
"objek": "shower curtain",
"asli": "right",
"qwen": "right",
"s": [
20.5,
35.3,
109.6,
393.0
],
"o": [
15.0,
34.9,
109.5,
395.9
],
"sGqa": [
174,
279,
219,
343
],
"oGqa": [
25,
38,
109,
392
]
},
{
"id": "2412075",
"w": 500,
"h": 333,
"tanya": "Is the striped pillow to the left or to the right of the teddy bear?",
"subjek": "striped pillow",
"objek": "teddy bear",
"asli": "right",
"qwen": "left",
"s": [
256.5,
152.5,
389.3,
244.9
],
"o": [
204.5,
161.4,
249.5,
209.2
],
"sGqa": [
250,
91,
400,
235
],
"oGqa": [
198,
160,
249,
209
]
},
{
"id": "2321955",
"w": 500,
"h": 500,
"tanya": "Is the bag to the right or to the left of the knife?",
"subjek": "bag",
"objek": "knife",
"asli": "right",
"qwen": "right",
"s": null,
"o": [
136.9,
335.4,
254.5,
403.5
],
"sGqa": [
318,
325,
486,
470
],
"oGqa": [
138,
336,
256,
403
]
},
{
"id": "2363785",
"w": 500,
"h": 307,
"tanya": "Is the white bowl to the left or to the right of the tomatoes?",
"subjek": "white bowl",
"objek": "tomatoes",
"asli": "left",
"qwen": "left",
"s": [
50.2,
62.2,
235.8,
237.1
],
"o": [
251.5,
130.5,
375.4,
173.8
],
"sGqa": [
50,
64,
234,
237
],
"oGqa": [
250,
129,
338,
168
]
},
{
"id": "2414948",
"w": 500,
"h": 375,
"tanya": "Is the silk blanket to the left or to the right of the book in this image?",
"subjek": "silk blanket",
"objek": "book in this image",
"asli": "right",
"qwen": "right",
"s": [
175.3,
66.4,
422.6,
305.7
],
"o": [
0.9,
124.0,
157.5,
321.4
],
"sGqa": [
176,
62,
345,
219
],
"oGqa": [
0,
111,
162,
346
]
},
{
"id": "2379059",
"w": 500,
"h": 333,
"tanya": "Is the player to the left or to the right of the racket?",
"subjek": "player",
"objek": "racket",
"asli": "right",
"qwen": "right",
"s": [
342.5,
80.2,
443.9,
258.3
],
"o": null,
"sGqa": [
343,
78,
441,
257
],
"oGqa": [
325,
144,
353,
204
]
},
{
"id": "2353038",
"w": 500,
"h": 333,
"tanya": "Is the man to the left or to the right of the pan?",
"subjek": "man",
"objek": "pan",
"asli": "right",
"qwen": "right",
"s": [
305.3,
155.9,
442.7,
332.0
],
"o": null,
"sGqa": [
307,
157,
440,
333
],
"oGqa": [
210,
235,
290,
262
]
},
{
"id": "2370112",
"w": 500,
"h": 375,
"tanya": "Is the screen to the left or to the right of the speaker?",
"subjek": "screen",
"objek": "speaker",
"asli": "right",
"qwen": "right",
"s": [
231.1,
82.4,
414.2,
218.2
],
"o": [
94.1,
107.5,
142.9,
177.9
],
"sGqa": [
234,
87,
410,
212
],
"oGqa": [
93,
106,
143,
179
]
},
{
"id": "2393401",
"w": 500,
"h": 375,
"tanya": "Is the catcher to the right or to the left of the batter?",
"subjek": "catcher",
"objek": "batter",
"asli": "right",
"qwen": "right",
"s": [
278.3,
152.6,
383.7,
292.7
],
"o": [
170.5,
76.6,
253.4,
277.3
],
"sGqa": [
278,
154,
385,
292
],
"oGqa": [
170,
82,
252,
278
]
},
{
"id": "2363722",
"w": 500,
"h": 333,
"tanya": "Is the chair to the left or to the right of the couch?",
"subjek": "chair",
"objek": "couch",
"asli": "right",
"qwen": "right",
"s": [
234.2,
149.0,
284.1,
215.5
],
"o": [
0.3,
177.1,
171.5,
283.0
],
"sGqa": [
233,
148,
285,
214
],
"oGqa": [
3,
176,
173,
281
]
},
{
"id": "713822",
"w": 500,
"h": 375,
"tanya": "Is the laptop to the left or to the right of the mouse?",
"subjek": "laptop",
"objek": "mouse",
"asli": "right",
"qwen": "left",
"s": [
394.6,
215.6,
482.3,
287.3
],
"o": [
439.9,
254.9,
465.6,
266.2
],
"sGqa": [
395,
216,
484,
288
],
"oGqa": [
305,
249,
328,
259
]
},
{
"id": "2405401",
"w": 393,
"h": 500,
"tanya": "Is the man to the right or to the left of the carriage?",
"subjek": "man",
"objek": "carriage",
"asli": "left",
"qwen": "left",
"s": [
0.3,
52.5,
72.3,
293.1
],
"o": [
57.4,
42.3,
377.6,
366.7
],
"sGqa": [
0,
55,
82,
291
],
"oGqa": [
160,
75,
378,
320
]
},
{
"id": "2345193",
"w": 500,
"h": 500,
"tanya": "Is the man to the right or to the left of the hydrant?",
"subjek": "man",
"objek": "hydrant",
"asli": "left",
"qwen": "left",
"s": [
241.8,
318.0,
291.7,
455.5
],
"o": null,
"sGqa": [
244,
320,
291,
457
],
"oGqa": [
327,
385,
437,
452
]
},
{
"id": "2321930",
"w": 500,
"h": 333,
"tanya": "Is the woman to the right or to the left of the plates?",
"subjek": "woman",
"objek": "plates",
"asli": "left",
"qwen": "left",
"s": [
102.1,
179.3,
128.1,
274.1
],
"o": [
291.5,
113.7,
477.8,
266.6
],
"sGqa": [
210,
179,
257,
268
],
"oGqa": [
336,
245,
390,
257
]
},
{
"id": "2333677",
"w": 500,
"h": 313,
"tanya": "Is the white vehicle to the right or to the left of the SUV?",
"subjek": "white vehicle",
"objek": "SUV",
"asli": "left",
"qwen": "left",
"s": [
184.7,
115.1,
231.1,
150.6
],
"o": [
336.0,
120.4,
371.3,
148.4
],
"sGqa": [
183,
116,
233,
150
],
"oGqa": [
334,
119,
376,
149
]
},
{
"id": "713076",
"w": 1024,
"h": 678,
"tanya": "Is the bowl to the right or to the left of the man?",
"subjek": "bowl",
"objek": "man",
"asli": "left",
"qwen": "left",
"s": [
425.8,
88.4,
529.2,
180.5
],
"o": [
258.6,
1.0,
1021.9,
675.1
],
"sGqa": [
426,
88,
527,
183
],
"oGqa": [
639,
0,
1024,
678
]
},
{
"id": "2347055",
"w": 500,
"h": 335,
"tanya": "Is the pot to the left or to the right of the woman?",
"subjek": "pot",
"objek": "woman",
"asli": "right",
"qwen": "right",
"s": null,
"o": [
11.0,
91.5,
57.4,
208.9
],
"sGqa": [
96,
131,
128,
152
],
"oGqa": [
10,
91,
57,
208
]
},
{
"id": "713333",
"w": 1024,
"h": 768,
"tanya": "Is the shelf to the right or to the left of the curtain?",
"subjek": "shelf",
"objek": "curtain",
"asli": "right",
"qwen": "right",
"s": [
305.0,
0.0,
1022.8,
767.7
],
"o": [
67.8,
0.3,
226.5,
286.2
],
"sGqa": [
331,
138,
947,
329
],
"oGqa": [
69,
0,
230,
288
]
},
{
"id": "2365515",
"w": 500,
"h": 375,
"tanya": "Is the chair to the left or to the right of the box?",
"subjek": "chair",
"objek": "box",
"asli": "right",
"qwen": "right",
"s": [
288.5,
162.1,
390.4,
268.5
],
"o": [
223.8,
178.4,
263.6,
206.7
],
"sGqa": [
284,
164,
386,
272
],
"oGqa": [
243,
222,
265,
239
]
},
{
"id": "2353106",
"w": 375,
"h": 500,
"tanya": "Is the woman to the left or to the right of the purse?",
"subjek": "woman",
"objek": "purse",
"asli": "left",
"qwen": "left",
"s": [
241.6,
236.2,
331.4,
490.1
],
"o": null,
"sGqa": [
214,
231,
268,
430
],
"oGqa": [
246,
293,
300,
411
]
},
{
"id": "2348891",
"w": 334,
"h": 500,
"tanya": "Is the backpack to the left or to the right of the woman?",
"subjek": "backpack",
"objek": "woman",
"asli": "right",
"qwen": "left",
"s": [
95.9,
258.4,
114.8,
284.4
],
"o": [
50.0,
249.4,
72.9,
320.3
],
"sGqa": [
95,
259,
113,
285
],
"oGqa": [
52,
249,
75,
320
]
},
{
"id": "2346159",
"w": 500,
"h": 332,
"tanya": "Is the frisbee to the right or to the left of the girl?",
"subjek": "frisbee",
"objek": "girl",
"asli": "right",
"qwen": "right",
"s": [
357.7,
205.0,
410.1,
264.4
],
"o": [
191.9,
89.3,
284.3,
300.5
],
"sGqa": [
359,
203,
408,
263
],
"oGqa": [
193,
90,
286,
300
]
},
{
"id": "2370705",
"w": 500,
"h": 336,
"tanya": "Is the person to the left or to the right of the white blanket?",
"subjek": "person",
"objek": "white blanket",
"asli": "left",
"qwen": "left",
"s": [
69.3,
155.0,
284.1,
330.1
],
"o": [
155.4,
128.7,
494.1,
329.7
],
"sGqa": [
67,
158,
242,
331
],
"oGqa": [
67,
158,
242,
331
]
},
{
"id": "2382366",
"w": 375,
"h": 500,
"tanya": "Is the yellow car to the right or to the left of the van?",
"subjek": "yellow car",
"objek": "van",
"asli": "left",
"qwen": "left",
"s": [
104.3,
335.8,
150.6,
352.0
],
"o": [
105.1,
337.1,
150.4,
351.6
],
"sGqa": [
1,
330,
26,
346
],
"oGqa": [
106,
337,
150,
354
]
},
{
"id": "2385819",
"w": 500,
"h": 375,
"tanya": "Is the small plate to the right or to the left of the bowl?",
"subjek": "small plate",
"objek": "bowl",
"asli": "right",
"qwen": "left",
"s": [
1.4,
83.1,
498.0,
372.5
],
"o": [
137.1,
48.1,
304.4,
175.1
],
"sGqa": [
236,
0,
500,
131
],
"oGqa": [
0,
0,
243,
119
]
},
{
"id": "2378355",
"w": 500,
"h": 375,
"tanya": "Are the white pillows to the left or to the right of the lamp?",
"subjek": "white pillows",
"objek": "lamp",
"asli": "left",
"qwen": "left",
"s": [
345.1,
112.2,
491.9,
207.0
],
"o": [
263.3,
40.9,
331.6,
158.6
],
"sGqa": [
165,
100,
259,
155
],
"oGqa": [
230,
22,
350,
175
]
},
{
"id": "2368451",
"w": 500,
"h": 281,
"tanya": "Is the green vehicle to the left or to the right of the car?",
"subjek": "green vehicle",
"objek": "car",
"asli": "right",
"qwen": "left",
"s": [
202.3,
103.1,
290.1,
153.2
],
"o": [
375.5,
122.9,
460.2,
149.0
],
"sGqa": [
273,
114,
297,
135
],
"oGqa": [
158,
102,
200,
138
]
},
{
"id": "2400343",
"w": 500,
"h": 375,
"tanya": "Is the chair to the left or to the right of the shelf?",
"subjek": "chair",
"objek": "shelf",
"asli": "right",
"qwen": "right",
"s": [
408.5,
142.8,
499.7,
285.6
],
"o": [
323.1,
163.0,
424.5,
240.6
],
"sGqa": [
408,
139,
500,
286
],
"oGqa": [
374,
173,
403,
214
]
},
{
"id": "2346426",
"w": 500,
"h": 220,
"tanya": "Is the table to the right or to the left of the refrigerator in the picture?",
"subjek": "table",
"objek": "refrigerator in the picture",
"asli": "left",
"qwen": "left",
"s": [
176.6,
139.4,
302.5,
218.9
],
"o": [
392.6,
87.6,
457.2,
207.9
],
"sGqa": [
177,
138,
305,
220
],
"oGqa": [
394,
89,
456,
208
]
},
{
"id": "2368963",
"w": 500,
"h": 413,
"tanya": "Is the dresser drawer to the right or to the left of the desk?",
"subjek": "dresser drawer",
"objek": "desk",
"asli": "left",
"qwen": "left",
"s": [
102.8,
277.1,
170.9,
379.9
],
"o": [
225.5,
279.8,
499.6,
412.6
],
"sGqa": [
106,
322,
169,
352
],
"oGqa": [
225,
280,
500,
413
]
},
{
"id": "2340966",
"w": 500,
"h": 375,
"tanya": "Is the girl to the right or to the left of the boy?",
"subjek": "girl",
"objek": "boy",
"asli": "left",
"qwen": "left",
"s": [
206.5,
174.7,
257.8,
300.5
],
"o": [
150.0,
199.1,
185.3,
276.8
],
"sGqa": [
104,
194,
124,
259
],
"oGqa": [
151,
201,
185,
276
]
},
{
"id": "2333881",
"w": 500,
"h": 375,
"tanya": "Is the girl to the left or to the right of the woman?",
"subjek": "girl",
"objek": "woman",
"asli": "left",
"qwen": "right",
"s": [
271.3,
99.0,
429.2,
306.8
],
"o": [
271.4,
99.2,
428.6,
306.5
],
"sGqa": [
270,
97,
429,
307
],
"oGqa": [
391,
196,
499,
283
]
},
{
"id": "2365742",
"w": 500,
"h": 333,
"tanya": "Is the end table to the right or to the left of the pillow?",
"subjek": "end table",
"objek": "pillow",
"asli": "left",
"qwen": "left",
"s": [
110.0,
132.6,
176.2,
160.3
],
"o": [
339.8,
108.0,
390.7,
154.0
],
"sGqa": [
112,
137,
176,
149
],
"oGqa": [
191,
121,
228,
158
]
},
{
"id": "2315436",
"w": 500,
"h": 375,
"tanya": "Is the man to the left or to the right of the kite?",
"subjek": "man",
"objek": "kite",
"asli": "left",
"qwen": "left",
"s": [
175.8,
282.5,
209.4,
317.8
],
"o": [
223.6,
235.2,
254.8,
287.5
],
"sGqa": [
174,
281,
211,
321
],
"oGqa": [
217,
235,
254,
304
]
},
{
"id": "2360703",
"w": 331,
"h": 500,
"tanya": "Is the box to the right or to the left of the TV?",
"subjek": "box",
"objek": "TV",
"asli": "left",
"qwen": "left",
"s": null,
"o": [
168.6,
323.7,
259.3,
477.8
],
"sGqa": [
98,
402,
152,
476
],
"oGqa": [
166,
322,
259,
483
]
},
{
"id": "2353354",
"w": 240,
"h": 320,
"tanya": "Is the white toilet to the left or to the right of the trash can?",
"subjek": "white toilet",
"objek": "trash can",
"asli": "left",
"qwen": "left",
"s": [
51.7,
123.0,
122.2,
295.2
],
"o": [
121.3,
209.1,
152.6,
274.1
],
"sGqa": [
52,
123,
121,
296
],
"oGqa": [
121,
210,
153,
274
]
},
{
"id": "286061",
"w": 1024,
"h": 768,
"tanya": "Is the cabinet to the right or to the left of the toilet?",
"subjek": "cabinet",
"objek": "toilet",
"asli": "left",
"qwen": "left",
"s": [
140.6,
522.9,
358.4,
767.3
],
"o": [
293.2,
397.5,
567.8,
731.3
],
"sGqa": [
118,
523,
357,
766
],
"oGqa": [
291,
396,
567,
733
]
},
{
"id": "2358823",
"w": 500,
"h": 333,
"tanya": "Is the woman to the right or to the left of the man?",
"subjek": "woman",
"objek": "man",
"asli": "left",
"qwen": "left",
"s": [
149.6,
1.0,
418.9,
331.7
],
"o": [
46.1,
121.5,
65.1,
173.3
],
"sGqa": [
0,
134,
27,
174
],
"oGqa": [
45,
123,
67,
175
]
},
{
"id": "2371297",
"w": 500,
"h": 248,
"tanya": "Is the baseball to the right or to the left of the player?",
"subjek": "baseball",
"objek": "player",
"asli": "left",
"qwen": "right",
"s": [
393.7,
31.6,
470.9,
62.7
],
"o": [
246.3,
21.4,
423.3,
203.6
],
"sGqa": [
210,
125,
246,
158
],
"oGqa": [
246,
22,
422,
202
]
},
{
"id": "2330050",
"w": 500,
"h": 375,
"tanya": "Is the freezer to the left or to the right of the container?",
"subjek": "freezer",
"objek": "container",
"asli": "left",
"qwen": "right",
"s": [
230.3,
44.7,
395.3,
359.4
],
"o": [
12.6,
208.1,
86.1,
325.9
],
"sGqa": [
228,
46,
400,
360
],
"oGqa": [
435,
289,
480,
337
]
},
{
"id": "2396708",
"w": 500,
"h": 333,
"tanya": "Is the white plate to the right or to the left of the bowl?",
"subjek": "white plate",
"objek": "bowl",
"asli": "left",
"qwen": "left",
"s": [
285.8,
104.4,
498.2,
303.7
],
"o": [
60.1,
78.2,
286.6,
267.1
],
"sGqa": [
0,
30,
127,
148
],
"oGqa": [
217,
76,
272,
130
]
},
{
"id": "2397397",
"w": 500,
"h": 333,
"tanya": "Is the man to the right or to the left of the umbrella?",
"subjek": "man",
"objek": "umbrella",
"asli": "left",
"qwen": "left",
"s": [
275.5,
69.4,
369.6,
307.8
],
"o": [
293.2,
47.0,
361.5,
160.2
],
"sGqa": [
46,
76,
83,
197
],
"oGqa": [
129,
61,
167,
140
]
},
{
"id": "2397825",
"w": 500,
"h": 332,
"tanya": "Is the blue car to the left or to the right of the helmet?",
"subjek": "blue car",
"objek": "helmet",
"asli": "left",
"qwen": "left",
"s": [
273.8,
224.8,
346.4,
260.1
],
"o": [
408.3,
234.5,
418.4,
244.3
],
"sGqa": [
266,
223,
351,
262
],
"oGqa": [
404,
233,
421,
244
]
},
{
"id": "1976",
"w": 800,
"h": 600,
"tanya": "Is the bed to the right or to the left of the phone?",
"subjek": "bed",
"objek": "phone",
"asli": "left",
"qwen": "left",
"s": [
0.4,
255.1,
338.6,
599.2
],
"o": [
428.8,
367.8,
503.1,
421.4
],
"sGqa": [
0,
255,
326,
600
],
"oGqa": [
426,
368,
502,
446
]
}
]
