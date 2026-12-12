(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{
BASE_URL:'https://api.creditcard.demo.com',
ENDPOINTS:{
CARDS:'/api/cards',
TRANSACTIONS:'/api/transactions',
USERS:'/api/users',
AUTH:'/auth'
},
TIMEOUT:5000
});
})();