/**
 * Global KaTeX macros available across every Pure Math & AI note.
 * Add new shortcuts here whenever you need them!
 */
export const latexMacros: Record<string, string> = {
  // Number sets & fields
  '\\R': '\\mathbb{R}',
  '\\C': '\\mathbb{C}',
  '\\Z': '\\mathbb{Z}',
  '\\Q': '\\mathbb{Q}',
  '\\N': '\\mathbb{N}',
  '\\F': '\\mathbb{F}',
  '\\K': '\\mathbb{K}',
  '\\T': '\\mathbb{T}',
  '\\S': '\\mathbb{S}',

  // Greek shortcuts
  '\\eps': '\\varepsilon',
  '\\vphi': '\\varphi',

  // Calligraphic letters
  '\\calA': '\\mathcal{A}',
  '\\calB': '\\mathcal{B}',
  '\\calD': '\\mathcal{D}',
  '\\calF': '\\mathcal{F}',
  '\\calG': '\\mathcal{G}',
  '\\calH': '\\mathcal{H}',
  '\\calL': '\\mathcal{L}',
  '\\calM': '\\mathcal{M}',
  '\\calN': '\\mathcal{N}',
  '\\calO': '\\mathcal{O}',
  '\\calP': '\\mathcal{P}',
  '\\calS': '\\mathcal{S}',
  '\\calT': '\\mathcal{T}',
  '\\calX': '\\mathcal{X}',
  '\\calY': '\\mathcal{Y}',

  // Lie algebras & Fraktur
  '\\fg': '\\mathfrak{g}',
  '\\fh': '\\mathfrak{h}',
  '\\fb': '\\mathfrak{b}',
  '\\fn': '\\mathfrak{n}',
  '\\fz': '\\mathfrak{z}',
  '\\gl': '\\mathfrak{gl}',
  '\\slalg': '\\mathfrak{sl}',
  '\\so': '\\mathfrak{so}',
  '\\su': '\\mathfrak{su}',
  '\\ad': '\\operatorname{ad}',
  '\\Ad': '\\operatorname{Ad}',

  // Algebra & Linear Algebra operators
  '\\Hom': '\\operatorname{Hom}',
  '\\End': '\\operatorname{End}',
  '\\Aut': '\\operatorname{Aut}',
  '\\Der': '\\operatorname{Der}',
  '\\Ker': '\\operatorname{Ker}',
  '\\Img': '\\operatorname{Im}',
  '\\Coker': '\\operatorname{Coker}',
  '\\Spec': '\\operatorname{Spec}',
  '\\Span': '\\operatorname{span}',
  '\\rank': '\\operatorname{rank}',
  '\\tr': '\\operatorname{tr}',
  '\\diag': '\\operatorname{diag}',
  '\\id': '\\operatorname{id}',
  '\\sgn': '\\operatorname{sgn}',
  '\\GL': '\\operatorname{GL}',
  '\\SL': '\\operatorname{SL}',
  '\\SO': '\\operatorname{SO}',
  '\\SU': '\\operatorname{SU}',

  // Analysis & Topology
  '\\supp': '\\operatorname{supp}',
  '\\esssup': '\\operatorname*{ess\\,sup}',
  '\\diam': '\\operatorname{diam}',
  '\\dist': '\\operatorname{dist}',
  '\\vol': '\\operatorname{vol}',
  '\\dd': '\\,\\mathrm{d}',
  '\\del': '\\partial',
  '\\norm': '\\left\\lVert #1 \\right\\rVert',
  '\\abs': '\\left\\lvert #1 \\right\\rvert',
  '\\inner': '\\left\\langle #1, #2 \\right\\rangle',
  '\\set': '\\left\\{ #1 \\right\\}',

  // Probability, Statistics & AI/ML
  '\\E': '\\mathbb{E}',
  '\\Prob': '\\mathbb{P}',
  '\\Var': '\\operatorname{Var}',
  '\\Cov': '\\operatorname{Cov}',
  '\\Corr': '\\operatorname{Corr}',
  '\\KL': 'D_{\\mathrm{KL}}',
  '\\ind': '\\mathbf{1}',
  '\\iid': '\\overset{\\text{i.i.d.}}{\\sim}',
  '\\argmin': '\\operatorname*{arg\\,min}',
  '\\argmax': '\\operatorname*{arg\\,max}',
  '\\softmax': '\\operatorname{softmax}',
  '\\ELBO': '\\operatorname{ELBO}',
};
