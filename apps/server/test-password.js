const bcrypt = require('bcrypt');

// 用户输入的密码
const inputPassword = '123456';

// 从数据库获取的哈希值
const hashedPassword = '$2b$10$T3YOs3DxB6niJQE4P.d/Mu6B4P32obDJDI.4GCoZ3WI.Wn.IDPIXq';

// 验证密码
bcrypt.compare(inputPassword, hashedPassword)
  .then(result => {
    console.log('密码匹配:', result);
    if (result) {
      console.log('✅ 密码正确！');
    } else {
      console.log('❌ 密码错误！');
    }
  })
  .catch(error => {
    console.error('验证过程中出现错误:', error);
  });