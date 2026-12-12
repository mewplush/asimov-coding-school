/* tslint:disable */
/* eslint-disable */
export function executar(codigo: string, entrada: string): string;
export function formatar(codigo: string): string;
export function diagnosticar(codigo: string): string;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
  readonly memory: WebAssembly.Memory;
  readonly diagnosticar: (a: number, b: number) => [number, number];
  readonly executar: (a: number, b: number, c: number, d: number) => [number, number];
  readonly formatar: (a: number, b: number) => [number, number];
  readonly rt_call: (a: number, b: number, c: number, d: number) => number;
  readonly rt_add: (a: number, b: number, c: number) => number;
  readonly rt_div: (a: number, b: number, c: number) => number;
  readonly rt_eq: (a: number, b: number, c: number) => number;
  readonly rt_ge: (a: number, b: number, c: number) => number;
  readonly rt_gt: (a: number, b: number, c: number) => number;
  readonly rt_in: (a: number, b: number, c: number) => number;
  readonly rt_index_get: (a: number, b: number, c: number) => number;
  readonly rt_index_set: (a: number, b: number, c: number) => number;
  readonly rt_is_truthy: (a: number) => number;
  readonly rt_last_error: () => number;
  readonly rt_le: (a: number, b: number, c: number) => number;
  readonly rt_len: (a: number, b: number) => number;
  readonly rt_lt: (a: number, b: number, c: number) => number;
  readonly rt_make_bool: (a: number, b: number) => number;
  readonly rt_make_dict: (a: number, b: number, c: number, d: number) => number;
  readonly rt_make_float: (a: number, b: number) => number;
  readonly rt_make_int: (a: bigint, b: number) => number;
  readonly rt_make_list: (a: number, b: number, c: number) => number;
  readonly rt_make_null: (a: number) => number;
  readonly rt_make_string: (a: number, b: number, c: number) => number;
  readonly rt_member_get: (a: number, b: number, c: number) => number;
  readonly rt_member_set: (a: number, b: number, c: number) => number;
  readonly rt_mod: (a: number, b: number, c: number) => number;
  readonly rt_mul: (a: number, b: number, c: number) => number;
  readonly rt_ne: (a: number, b: number, c: number) => number;
  readonly rt_neg: (a: number, b: number) => number;
  readonly rt_not: (a: number, b: number) => number;
  readonly rt_pow: (a: number, b: number, c: number) => number;
  readonly rt_print: (a: number, b: number) => number;
  readonly rt_release: (a: number) => number;
  readonly rt_retain: (a: number, b: number) => number;
  readonly rt_set_position: (a: number, b: number, c: number) => void;
  readonly rt_str_concat: (a: number, b: number, c: number) => number;
  readonly rt_sub: (a: number, b: number, c: number) => number;
  readonly rt_table: () => number;
  readonly rt_throw: (a: number, b: number) => number;
  readonly rt_to_string: (a: number, b: number) => number;
  readonly rt_type_name: (a: number, b: number) => number;
  readonly rt_version: () => number;
  readonly __wbindgen_export_0: WebAssembly.Table;
  readonly __wbindgen_malloc: (a: number, b: number) => number;
  readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
  readonly __wbindgen_free: (a: number, b: number, c: number) => void;
  readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;
/**
* Instantiates the given `module`, which can either be bytes or
* a precompiled `WebAssembly.Module`.
*
* @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
*
* @returns {InitOutput}
*/
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
* If `module_or_path` is {RequestInfo} or {URL}, makes a request and
* for everything else, calls `WebAssembly.instantiate` directly.
*
* @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
*
* @returns {Promise<InitOutput>}
*/
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
