import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export default function Footer() {
    return (
        <footer className="bg-light py-3 mt-auto">
            <Container>
                <Row>
                    <Col className="text-center">
                        <small className="text-muted">
                            Developed by Enxhi Tabaku
                        </small>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}