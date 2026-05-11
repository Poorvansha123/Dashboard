import { useState, useMemo, useEffect } from 'react';
import styled from 'styled-components';
import usersRepository from '../../repositories/usersRepository';
import { getUniqueValues, includes } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorMessage from '../common/ErrorMessage';
import { SearchIcon } from '../icons';

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState('az');
  const [cityFilter, setCityFilter] = useState('all');

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await usersRepository.getAll();
      setUsers(data);
    } catch (err) {
      setError(err.message || 'Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const cities = useMemo(() => getUniqueValues(users, 'address.city'), [users]);

  const filteredUsers = useMemo(() => {
    let result = [...users];

    if (search.trim()) {
      result = result.filter(
        (u) => includes(u.name, search) || includes(u.email, search)
      );
    }

    if (cityFilter !== 'all') {
      result = result.filter((u) => u.address.city === cityFilter);
    }

    result.sort((a, b) =>
      sortOrder === 'az'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

    return result;
  }, [users, search, sortOrder, cityFilter]);

  if (loading) return <LoadingSpinner fullPage={false} />;
  if (error) return <ErrorMessage message={error} onRetry={fetchUsers} />;

  return (
    <Wrapper>
      {/* Controls */}
      <Controls>
        <SearchBox>
          <SearchIcon color="#9CA3AF" />
          <input
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </SearchBox>

        <Filters>
          <Select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} aria-label="Sort order">
            <option value="az">Sort: A → Z</option>
            <option value="za">Sort: Z → A</option>
          </Select>

          <Select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} aria-label="Filter by city">
            <option value="all">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </Select>
        </Filters>
      </Controls>

      <ResultCount>
        Showing <strong>{filteredUsers.length}</strong> of {users.length} users
      </ResultCount>

      {/* Table */}
      <TableScroll>
        <Table>
          <thead>
            <tr>
              <Th>Name</Th>
              <Th>Email</Th>
              <Th>Company</Th>
              <Th>City</Th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <Td colSpan={4}>
                  <EmptyMsg>No users match your filters.</EmptyMsg>
                </Td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <Tr key={user.id}>
                  <Td>
                    <UserCell>
                      <UserAvatar>{user.name.charAt(0)}</UserAvatar>
                      <UserName>{user.name}</UserName>
                    </UserCell>
                  </Td>
                  <Td><EmailText>{user.email}</EmailText></Td>
                  <Td><CompanyText>{user.company.name}</CompanyText></Td>
                  <Td><CityBadge>{user.address.city}</CityBadge></Td>
                </Tr>
              ))
            )}
          </tbody>
        </Table>
      </TableScroll>
    </Wrapper>
  );
};

export default UsersTable;

/* ─── Styled Components ─── */

const Wrapper = styled.div`
  background: ${({ theme }) => theme.colors.background.card};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.card};
  overflow: hidden;
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 24px 0;
  flex-wrap: wrap;

  ${({ theme }) => theme.breakpoints.mobile} {
    padding: 16px 16px 0;
  }
`;

const SearchBox = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 200px;
  background: ${({ theme }) => theme.colors.background.input};
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  padding: 9px 16px;

  input {
    flex: 1;
    font-size: ${({ theme }) => theme.fonts.size.md};
    color: ${({ theme }) => theme.colors.text.primary};
    background: transparent;
    min-width: 0;

    &::placeholder { color: ${({ theme }) => theme.colors.text.light}; }
  }
`;

const Filters = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const Select = styled.select`
  appearance: none;
  padding: 9px 36px 9px 14px;
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  font-size: ${({ theme }) => theme.fonts.size.md};
  color: ${({ theme }) => theme.colors.text.primary};
  background: #fff url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236B7280' stroke-width='2'><polyline points='6 9 12 15 18 9'/></svg>") no-repeat right 12px center;
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.fast};
  outline: none;

  &:hover, &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const ResultCount = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  padding: 10px 24px 14px;

  strong { color: ${({ theme }) => theme.colors.primary}; }
`;

const TableScroll = styled.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 560px;
`;

const Th = styled.th`
  padding: 12px 24px;
  text-align: left;
  font-size: ${({ theme }) => theme.fonts.size.sm};
  font-weight: ${({ theme }) => theme.fonts.weight.semibold};
  color: ${({ theme }) => theme.colors.text.secondary};
  background: ${({ theme }) => theme.colors.background.input};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  white-space: nowrap;

  ${({ theme }) => theme.breakpoints.mobile} {
    padding: 10px 16px;
  }
`;

const Tr = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  transition: background 0.15s;

  &:hover { background: ${({ theme }) => theme.colors.background.main}; }
  &:last-child { border-bottom: none; }
`;

const Td = styled.td`
  padding: 14px 24px;
  font-size: ${({ theme }) => theme.fonts.size.md};
  color: ${({ theme }) => theme.colors.text.primary};
  vertical-align: middle;

  ${({ theme }) => theme.breakpoints.mobile} {
    padding: 12px 16px;
  }
`;

const UserCell = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const UserAvatar = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ theme }) => theme.fonts.size.md};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  flex-shrink: 0;
`;

const UserName = styled.span`
  font-weight: ${({ theme }) => theme.fonts.weight.medium};
`;

const EmailText = styled.span`
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const CompanyText = styled.span`
  font-weight: ${({ theme }) => theme.fonts.weight.medium};
`;

const CityBadge = styled.span`
  display: inline-block;
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  background: ${({ theme }) => theme.colors.primaryLight}22;
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.fonts.size.sm};
  font-weight: ${({ theme }) => theme.fonts.weight.medium};
`;

const EmptyMsg = styled.p`
  text-align: center;
  padding: 40px;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: ${({ theme }) => theme.fonts.size.md};
`;
