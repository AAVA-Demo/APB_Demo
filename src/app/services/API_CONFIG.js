(function(){
'use strict';
angular.module('creditCardApp')
.constant('API_CONFIG',{
baseUrl:'https://api.creditcard.demo/v1',
endpoints:{
cardsSummary:'/cards/summary',
cardsDetail:'/cards',
transactions:'/transactions',
userProfile:'/user/profile'
}
});