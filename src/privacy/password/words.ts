/**
 * Passphrase word list: about 1,100 short, common, easy-to-spell English words.
 * Written for kitdino (CC0). Every word is unique, lower case and 3 to 7 letters long.
 * Each word adds log2(list length), about 10 bits, of entropy.
 */
export const PASSPHRASE_WORDS: readonly string[] = (
  'able acid acorn actor adapt adult agent agree ahead alarm album alert alien alive alley allow alloy alone alpha ' +
  'amber ample angel anger angle ankle apple apron arena argue armor array arrow aside asset atlas attic audio ' +
  'avoid awake award aware bacon badge bagel baker balsa banjo barn basil basin batch beach beacon beard beast ' +
  'beaver begin bench berry bike birch bison black blade blank blast blaze bleak blend bless blink bliss block ' +
  'bloom blue blunt board boat bonus boost booth boots border bottle bounce bowl brain brake brand brave bread ' +
  'break brick bride brief bright brim bring brisk broad bronze brook broom brown brush bucket buddy build bulb ' +
  'bundle bunny burst butter button cabin cable cactus cage cake calm camel camp canal candle candy canoe canvas ' +
  'canyon cape carbon cargo carpet carrot carry cart carve castle catch cause cave cedar cello cement chain chair ' +
  'chalk champ charm chase cheek cheer chef cherry chess chest chick chief child chili chime chip choir chord ' +
  'chunk cider cinema circle city civil claim clamp clap clash class clay clean clear clerk click cliff climb ' +
  'clinic clip clock cloud clove clown club clue coach coast cobalt cobra cocoa coil coin comet comic coral cork ' +
  'corn cosmic cotton couch cough count cover coyote crab craft crane crash crate crawl crayon cream creek crest ' +
  'crew crisp crowd crown crumb crush crust cube cuddle curl curry curve cycle daily daisy dance dandy dart dawn ' +
  'deal debut decade deck deep deer delta denim depth desert desk detail dial diary diesel diet digit dingo ' +
  'dinner disco dish ditch dive dizzy dock doctor dodge dog dolly dolphin dome donkey donor door dose dove dozen ' +
  'draft dragon drain drama drape dream dress drift drill drink drive drone drum dryer duck dune dusk dust eagle ' +
  'early earth easel east easy echo edge eight elbow elder elect elite elm ember emblem emerge empty enjoy enter ' +
  'entry envoy epic equal equip erase error essay ethic event every exact exit extra fable face fact fade fairy ' +
  'faith falcon fancy farm fast fault feast fern ferry fetch fever fiber field fifth fig film final finch find ' +
  'fire firm first fish fix flag flame flap flash flask fleet flick flint float flock flood floor flour flow ' +
  'fluff flute foam focus fog foil folk fond food forest forge fork form fort forum fossil found fox frame fresh ' +
  'friend frog front frost fruit fudge fuel funny fur fuzzy gadget gain galaxy game garden garlic gate gaze gecko ' +
  'gem gentle ghost giant gift ginger giraffe glad glass gleam glide globe gloom glove glow glue goat gold golf ' +
  'good goose grace grain grand grape graph grass gravy great green grid grill grin grip groove group grove grow ' +
  'guard guess guest guide guitar gull habit hair half hall hammer hand happy harbor hard harp hat hatch haven ' +
  'hawk hazel heart heat hedge helmet help hen herb hero hike hill hint hippo hobby hockey holly home honey hood ' +
  'hope horse hotel hound house hover human humor hunt hurry husky hut icing icon idea igloo image inch index ' +
  'ink inner input iron island ivory ivy jacket jade jaguar jam jar jazz jelly jewel jig jingle joke jolly joy ' +
  'judge juice jumbo jump jungle junior just kayak keen kennel kettle key kick kind king kiosk kite kitten kiwi ' +
  'knee knife knit knob knot koala label lace ladder lake lamp lance land lane lantern laser last latch laugh ' +
  'lava lawn layer leaf lean learn lemon lens lever light lilac lily limit lime line link lion liquid list lively ' +
  'llama loaf lobby local lock lodge logic lone long loop lotus loud lucky lumber lunar lunch lush lute lynx ' +
  'magic magnet maple marble march marsh mask match meadow medal melon memo mercy merge mesh metal meteor mild ' +
  'milk mimic mind mint mirror mist mitten mixer model moist mole moment money monk moon moose moral morning ' +
  'moss motor mount mouse movie mud mug mural music mustard myth nacho nail name napkin navy neat nectar nerve ' +
  'nest net never newt night nimble noble nod noise noodle north nose note novel nudge nut oak oasis oat ocean ' +
  'olive omega onion opal open opera orbit orchid order organ otter ounce outer oval oven owl oxygen oyster ' +
  'paddle page paint pair palm panda panel panic paper parade parcel park parrot party pasta patch path patrol ' +
  'pause peach peanut pear pearl pedal pencil penny pepper perch pet piano pickle picnic piece pig pilot pine ' +
  'pink pipe pizza plain plan plank plant plaza plum plush pocket poem point polar pond pony pool poppy port ' +
  'pouch power prairie press pretty prism prize proof proud pulse pump punch puppy pure purple puzzle quail quake ' +
  'quartz queen quest quick quiet quilt quirk quote rabbit raccoon radar radio raft rail rain raise rally ranch ' +
  'range rapid raven razor reach ready realm reef relax relay remix rent reply rest rhino rhythm ribbon rice ' +
  'ride ridge rifle right ring ripple river road roast robin robot rocket rodeo roll roof room root rope rose ' +
  'rough round route rover royal rubber ruby rug rule rush rye saddle safe saga sage sail salad salmon salt ' +
  'sample sand sauce scale scarf scene scoop scout screen sea season seed seesaw sense serve seven shade shadow ' +
  'shake shape share shark sheep shelf shell shine ship shirt shoe shore short shrub sight silk silver simple ' +
  'singer siren skate sketch ski skill skirt sky slate sled sleep slice slide slim slope slow small smart smile ' +
  'smoke snack snail snake snow soap sock soda sofa soft solar solid sonic sound soup south space spare spark ' +
  'speed spice spider spike spin spirit splash spoon sport spot spray spring spruce square squid stable staff ' +
  'stage stair stamp stand star start steam steel stem step stick still stone stool storm story stove straw ' +
  'stream street stripe strong studio sugar summer sun super surf swan swap sweet swift swim swing sword syrup ' +
  'table taco tail talent tango tank tape target task taste tea teal tent tenth term thank theme thick thumb ' +
  'thunder ticket tide tiger tile timber tin tiny tip title toast today token tomato tone tooth topaz torch ' +
  'tower town toy trace track trade trail train tray tree trend tribe trick trip troop trout truck true trunk ' +
  'trust tulip tuna tunnel turbo turkey turn turtle tutor twig twin twist ugly uncle under union unit ' +
  'upper urban urge usher usual valley value vapor vase velvet venue verse vessel video view villa vine violet ' +
  'viola vital vivid vocal voice volcano vote voyage wagon waist walk wall walnut waltz wand warm wash wasp watch ' +
  'water wave wax weasel weave wedge week weigh whale wheat wheel whisk white whole widow width wild willow wind ' +
  'wing winter wire wise wish wolf wonder wood wool word work world worm wrap wren yacht yard yarn year yellow ' +
  'yield yoga young youth zebra zero zest zigzag zinc zone zoom'
).split(' ')
