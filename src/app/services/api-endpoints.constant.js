(function(){
'use strict';
angular.module('creditCardApp').constant('API_ENDPOINTS',{
AUTH_VALIDATE:'/api/auth/validate',
CARDS:'/api/cards',
TRANSACTIONS:'/api/transactions',
USER_CARDS:'/api/user/cards',
CARD_SPEND:'/api/analytics/card-spend'
});
})();