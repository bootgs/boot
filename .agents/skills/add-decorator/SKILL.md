---
name: add-decorator
description: This skill should be used when the user asks to "add a decorator", "create a new decorator", "add an alias for a decorator", "add a validation decorator", "add a parameter decorator" or "add a pipe" to the Boot.gs library in src/controller/decorators. It gives the folder, the factory, the metadata, the tests and the documentation a new decorator needs.
---

# Add a decorator

A decorator only writes metadata with `reflect-metadata`; a service reads it later. Afterwards go through the
[Change code](../../../docs/protocols/change-code.md) protocol.

## 1. Folder and factory

One decorator in a file named after it, in `src/controller/decorators/<group>/`:

| Group        | What the decorator marks            | Build it with                                                    | Copy from                      |
| :----------- | :---------------------------------- | :--------------------------------------------------------------- | :----------------------------- |
| `routing`    | a method as a route of an HTTP verb | `createHttpDecorator(RequestMethod.X)`                           | `routing/Get.ts`               |
| `params`     | a parameter and where its value is  | `createParamDecorator(ParamSource.X)`                            | `params/Query.ts`              |
| `validation` | a parameter that a pipe validates   | `addParamPipe(target, propertyKey, parameterIndex, new XPipe())` | `validation/Min.ts`            |
| `appsscript` | a method as a handler of an event   | `createAppsScriptDecorator(AppsScriptEventType.X)`               | `appsscript/OnEdit.ts`         |
| `web`        | a method and how its result is sent | `Reflect.defineMetadata(KEY, value, descriptor.value)`           | `web/ResponseStatus.ts`        |
| `di`         | a class or a parameter for the DI   | an existing decorator, when the new one is a stereotype          | `di/Service.ts`                |
| `controller` | a class as a controller of a kind   | read `controller/Controller.ts` first                            | `controller/RestController.ts` |

The factories are in `src/repository/`. Do not use `createMethodDecorator`: nothing uses it.

## 2. Metadata

- **An alias** (`GetMapping` for `Get`, `RequestParam` for `Query`) calls the same factory with the same argument.
- **A new value of an existing kind** needs a member of the enum in `src/domain/enums/` and a branch in its
  reader: `Router` for `ParamSource`, `RouterExplorer` for `RequestMethod`, `EventDispatcher` for
  `AppsScriptEventType`.
- **A new kind of metadata** needs a key in `src/domain/constants/metadata.ts` and a service that reads it;
  without a reader the decorator does nothing.

## 3. Code

- JSDoc with `@param`, `@returns` and an `@example` that imports from `"bootgs"`.
- A validation decorator has its pipe in `validation/pipes/<Name>Pipe.ts`, exported from `pipes/index.ts`; the
  pipe implements `PipeTransform` and throws an `Error` on an invalid value.
- Add `export * from "./<Name>";` to the `index.ts` of the group.

## 4. Tests

In `test/unit/controller/decorators/<group>/<Name>/`, files `<Name>.positive.unit.test.ts`,
`<Name>.negative.unit.test.ts` and `<Name>.boundary.unit.test.ts`; copy those of `params/Query/`. Metadata of a
parameter is on the prototype of the class, metadata of a method on the function. When step 2 changed a service,
add a test that sends a request or an event through the application, as `params/Integration/` does.

## 5. Documentation

Add a row to the matching table in `docs/guide/decorators.md`. Do not add the decorator to `README.md` unless the
maintainer asks: it has 18 translations.

## 6. Check

```bash
pnpm run check
pnpm run build
pnpm run test:mutation
```
