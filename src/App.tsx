import React from 'react';
import styled from 'styled-components';

// Import all components
import Button from './components/Button/Button';
import Label from './components/Label/Label';
import Text from './components/Text/Text';
import Table from './components/Table/Table';
import TableHeader from './components/TableHeader/TableHeader';
import TableRow from './components/TableRow/TableRow';
import TableCell from './components/TableCell/TableCell';
import TableFooter from './components/TableFooter/TableFooter';
import Dropdown from './components/Dropdown/Dropdown';
import RadioButton from './components/RadioButton/RadioButton';
import Img from './components/Img/Img';
import HeroImage from './components/HeroImage/HeroImage';
import Card from './components/Card/Card';

// Page Layout Styles
const PageContainer = styled.div`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f4f4f9;
  min-height: 100vh;
`;

const Section = styled.section`
  background: white;
  margin: 20px auto;
  padding: 30px;
  max-width: 1000px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
`;

const SectionTitle = styled.h2`
  border-bottom: 2px solid #eee;
  padding-bottom: 10px;
  margin-bottom: 20px;
  color: #333;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  align-items: start;
`;

const ComponentBlock = styled.div`
  border: 1px dashed #ccc;
  padding: 20px;
  border-radius: 4px;
`;

const LabelText = styled.p`
  font-weight: bold;
  color: #666;
  margin-bottom: 10px;
  font-size: 0.9rem;
`;

function App() {
  return (
    <PageContainer>
      <HeroImage 
        src="https://as2.ftcdn.net/jpg/00/98/51/39/1000_F_98513963_kUhivDRmAE3zdAwjYZM80jdauUmqR7A2.jpg" 
        text="Assignment 12: Web Component Library" 
      />

      <Section>
        <SectionTitle>Typography & Labels</SectionTitle>
        <Grid>
          <ComponentBlock>
            <LabelText>Normal State</LabelText>
            <Label text="Username Label" />
            <Text content="This is standard text content." />
          </ComponentBlock>
          <ComponentBlock>
            <LabelText>Disabled State</LabelText>
            <Label text="Username Label" disabled />
            <Text content="This is disabled text content." disabled />
          </ComponentBlock>
        </Grid>
      </Section>

      <Section>
        <SectionTitle>Buttons</SectionTitle>
        <Grid>
          <ComponentBlock>
            <Button text="Submit" onClick={() => alert('Clicked!')} primary />
            <br /><br />
            <Button text="Cancel" primary={false} />
          </ComponentBlock>
          <ComponentBlock>
            <Button text="Submit (Disabled)" disabled primary />
            <br /><br />
            <Button text="Cancel (Disabled)" disabled primary={false} />
          </ComponentBlock>
        </Grid>
      </Section>

      <Section>
        <SectionTitle>Inputs</SectionTitle>
        <Grid>
          <ComponentBlock>
            <LabelText>Dropdown</LabelText>
            <Dropdown options={['Option 1', 'Option 2', 'Option 3']} />
            <br /><br />
            <LabelText>Radio Buttons</LabelText>
            <RadioButton label="Yes" value="yes" name="group1" />
            <RadioButton label="No" value="no" name="group1" />
          </ComponentBlock>
          <ComponentBlock>
            <LabelText>Disabled Dropdown</LabelText>
            <Dropdown options={['Option 1']} disabled />
            <br /><br />
            <LabelText>Disabled Radio</LabelText>
            <RadioButton label="Yes" value="yes" name="group2" disabled />
            <RadioButton label="No" value="no" name="group2" disabled checked />
          </ComponentBlock>
        </Grid>
      </Section>

      <Section>
        <SectionTitle>Data Table</SectionTitle>
        <Grid>
          <ComponentBlock>
            <LabelText>Active Table</LabelText>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableCell isHeader>Name</TableCell>
                  <TableCell isHeader>Role</TableCell>
                </TableRow>
              </TableHeader>
              <tbody>
                <TableRow>
                  <TableCell>Mike</TableCell>
                  <TableCell>Admin</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>User</TableCell>
                  <TableCell>Guest</TableCell>
                </TableRow>
              </tbody>
              <TableFooter>
                <TableRow>
                  <TableCell>Total</TableCell>
                  <TableCell>2 Users</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </ComponentBlock>
          
          <ComponentBlock>
            <LabelText>Disabled Table</LabelText>
            <Table disabled>
              <TableHeader disabled>
                <TableRow>
                  <TableCell isHeader>Name</TableCell>
                  <TableCell isHeader>Role</TableCell>
                </TableRow>
              </TableHeader>
              <tbody>
                <TableRow disabled>
                  <TableCell>Mike</TableCell>
                  <TableCell>Admin</TableCell>
                </TableRow>
              </tbody>
            </Table>
          </ComponentBlock>
        </Grid>
      </Section>

      <Section>
        <SectionTitle>Images & Cards</SectionTitle>
        <Grid>
          <ComponentBlock>
            <LabelText>Active Card</LabelText>
            <Card 
              title="Active Item" 
              content="This card is interactive and hovers." 
              image="https://lumiere-a.akamaihd.net/v1/images/star-wars-movies-and-series-guide-article-feature_a12ab7bb.jpeg?region=0,0,1600,900&width=768"
            />
          </ComponentBlock>
          <ComponentBlock>
            <LabelText>Disabled Card</LabelText>
            <Card 
              title="Disabled Item" 
              content="This card is faded and static." 
              image="https://lumiere-a.akamaihd.net/v1/images/star-wars-movies-and-series-guide-article-feature_a12ab7bb.jpeg?region=0,0,1600,900&width=768"
              disabled
            />
          </ComponentBlock>
        </Grid>
        <br />
        <Grid>
           <ComponentBlock>
            <LabelText>Normal Image</LabelText>
            <Img src="https://lumiere-a.akamaihd.net/v1/images/star-wars-movies-and-series-guide-article-feature_a12ab7bb.jpeg?region=0,0,1600,900&width=768" alt="Star Wars" />
           </ComponentBlock>
           <ComponentBlock>
            <LabelText>Disabled Image (Grayscale)</LabelText>
            <Img src="https://lumiere-a.akamaihd.net/v1/images/star-wars-movies-and-series-guide-article-feature_a12ab7bb.jpeg?region=0,0,1600,900&width=768" alt="Star Wars" disabled />
           </ComponentBlock>
        </Grid>
      </Section>
    </PageContainer>
  );
}

export default App;