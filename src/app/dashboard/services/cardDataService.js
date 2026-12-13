(function(){
'use strict';
angular.module('creditCardApp').service('cardDataService',['$q','apiService',function($q,apiService){
let cachedCards=null;
this.getCards=function(){
if(cachedCards){
return $q.resolve(cachedCards);
}
return apiService.get('/cards').then(function(cards){
cachedCards=cards;
return cards;
}).catch(function(){
return [{
cardId:'c1',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,currentMonthSpend:8500
},{
cardId:'c2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:30000,availableCredit:20000,outstandingAmount:10000,currentMonthSpend:5200
}];
});
};
this.clearCache=function(){
cachedCards=null;
};
}]);
})();