import request from '../services/api';

const usersRepository = {
  getAll: () => request('/users'),
};

export default usersRepository;
