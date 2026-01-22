import React from "react";
import styled from "styled-components";

const Container = ({ children }) => {
	return <ContainerMain>{children}</ContainerMain>;
};

export default Container;

const ContainerMain = styled.div`
	padding: 2rem 4rem;

	@media (max-width: 768px) {
		padding: 2rem;
	}
`;
