(function(){
'use strict';
angular.module('creditCardApp').service('cardDataServiceCards',['$q','apiService',function($q,apiService){
let cachedCards=null;
this.getAllCards=function(){
if(cachedCards){
return $q.resolve(cachedCards);
}
return apiService.get('/cards').then(function(cards){
cachedCards=cards;
return cards;
}).catch(function(){
return[{
cardId:'c1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',expiryDate:'12/25',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,isActive:true
},{
cardId:'c2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',expiryDate:'08/26',creditLimit:30000,availableCredit:20000,outstandingAmount:10000,isActive:true
},{
cardId:'c3',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',expiryDate:'03/24',creditLimit:20000,availableCredit:5000,outstandingAmount:15000,isActive:false
}];
});
};
this.clearCache=function(){
cachedCards=null;
};
}]);
})();