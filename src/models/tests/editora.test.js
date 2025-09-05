import { describe, expect, jest } from "@jest/globals";
import Editora from "../editora.js";

describe("Testando model Editora", () => {
	const objetoEditora = {
		nome: "CDC",
		cidade: "São Paulo",
		email: "c@c.com",
	};

	it("Deve instanciar uma nova editora", () => {
		const editora = new Editora(objetoEditora);

		expect(editora).toEqual(expect.objectContaining(objetoEditora));
	});

	it("Deve salvar editora no BD (simulado)", async () => {
		const editora = new Editora(objetoEditora);
		editora.salvar = jest.fn().mockReturnValue({
            id: 10,
			nome: "CDC",
			cidade: "São Paulo",
			email: "c@c.com",
			created_at: "2025-09-05",
			updated_at: "2025-09-05",
		});

		const retorno = editora.salvar();

		expect(retorno).toEqual(
			expect.objectContaining({
				id: expect.any(Number),
				...objetoEditora,
				created_at: expect.any(String),
				updated_at: expect.any(String),
			})
		);
	});
});
