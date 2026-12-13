(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['$http','$q',function($http,$q){
const self=this;
let cardCache=null;
self.getCards=function(){
if(cardCache){
return $q.resolve(cardCache);
}
return $http.get('/api/cards').then(function(response){
cardCache=response.data;
return cardCache;
}).catch(function(){
const mockCards=[{cardId:'1',cardNumber:'**** **** **** 1234',cardType:'Visa'},{cardId:'2',cardNumber:'**** **** **** 5678',cardType:'MasterCard'},{cardId:'3',cardNumber:'**** **** **** 9012',cardType:'Amex'}];
cardCache=mockCards;
return mockCards;
});
};
}]);
})();