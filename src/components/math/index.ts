import Definition from './Definition.astro';
import Theorem from './Theorem.astro';
import Lemma from './Lemma.astro';
import Proposition from './Proposition.astro';
import Corollary from './Corollary.astro';
import Example from './Example.astro';
import Proof from './Proof.astro';
import Notes from './Notes.astro';
import Ref from './Ref.astro';

export const mdxComponents = {
  Definition,
  Theorem,
  Lemma,
  Proposition,
  Corollary,
  Example,
  Proof,
  Notes,
  Note: Notes,
  Ref,
};
