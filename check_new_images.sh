#!/bin/bash
echo "Checking which new course images exist..."
echo ""
echo "INFANT-TODDLER:"
for img in guitar.svg drum-playing.svg pincer-grasp.svg enormous-elephant.svg; do
  if [ -f "public/assets/images/infant-toddler/exercises/$img" ]; then
    echo "✓ $img"
  else
    echo "✗ $img"
  fi
done
echo ""
echo "EARLY CHILDHOOD:"
for img in nouns-common.svg nouns-proper.svg nouns-abstract.svg nouns-concrete.svg nouns-countable.svg nouns-uncountable.svg nouns-compound.svg nouns-collective.svg nouns-plural.svg nouns-proper-sentence.svg nouns-count.svg nouns-possessive.svg phrasal-verbs-turn-on.svg phrasal-verbs-turn-off.svg phrasal-verbs-look-forward.svg phrasal-verbs-take-off.svg phrasal-verbs-put-back.svg phrasal-verbs-eat-out.svg phrasal-verbs-go-with.svg phrasal-verbs-try-on.svg phrasal-separable.svg ant-colony.svg watermelon.svg mango.svg strawberry.svg blueberry.svg pineapple.svg dump-truck.svg excavator.svg gorilla-family.svg owl-hunt.svg koala-tree.svg hippo-water.svg parrot-mimic.svg flying-squirrel-glide.svg zebra-foal.svg violin-bow.svg desert-landscape.svg crab-sideways.svg bolt-nut.svg addition-7-5.svg color-mixing.svg; do
  if [ -f "public/assets/images/early-childhood/exercises/$img" ]; then
    echo "✓ $img"
  else
    echo "✗ $img"
  fi
done
echo ""
echo "PRE-TEEN:"
for img in triangle-angles.svg law-of-cosines.svg cell-structure.svg hydrogen-atom.svg ph-scale.svg scientific-method.svg emotion-anger.svg; do
  if [ -f "public/assets/images/pre-teen/exercises/$img" ]; then
    echo "✓ $img"
  else
    echo "✗ $img"
  fi
done
echo ""
echo "TEEN-ADULT:"
for img in programming-loop.svg budget-allocation.svg; do
  if [ -f "public/assets/images/teen-adult/exercises/$img" ]; then
    echo "✓ $img"
  else
    echo "✗ $img"
  fi
done
