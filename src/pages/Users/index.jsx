import styled from 'styled-components';
import UsersTable from '../../components/table/UsersTable';

const Users = () => (
  <Page>
    <PageHeader>
      <div>
        <PageTitle>Users</PageTitle>
        <PageSub>Manage and view all registered users</PageSub>
      </div>
    </PageHeader>
    <UsersTable />
  </Page>
);

export default Users;

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
`;

const PageTitle = styled.h2`
  font-size: ${({ theme }) => theme.fonts.size.xxl};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
`;

const PageSub = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.md};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-top: 2px;
`;
