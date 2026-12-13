(function(){
'use strict';
angular.module('cardManagementModule').factory('CardRepositoryFactory',['$resource',function($resource){
return $resource('/api/users/:userId/cards/:cardId',{userId:'@userId',cardId:'@cardId'},{
fetchCards:{method:'GET',isArray:true,interceptor:{response:function(response){
if(!response.data||response.data.length===0){
return[{cardId:'card1',userId:'user123',cardNumber:'****1234',cardHolderName:'John Doe',cardType:'Visa',issuer:'Bank A',creditLimit:5000,availableCredit:3000,outstandingAmount:2000,expiryDate:'12/25',isActive:true},{cardId:'card2',userId:'user123',cardNumber:'****5678',cardHolderName:'John Doe',cardType:'Mastercard',issuer:'Bank B',creditLimit:10000,availableCredit:7000,outstandingAmount:3000,expiryDate:'06/26',isActive:true},{cardId:'card3',userId:'user123',cardNumber:'****9012',cardHolderName:'John Doe',cardType:'Amex',issuer:'Bank C',creditLimit:8000,availableCredit:5000,outstandingAmount:3000,expiryDate:'09/24',isActive:true}];
}
return response.data;
}}},
getCard:{method:'GET',interceptor:{response:function(response){
if(!response.data){
return{cardId:'card1',userId:'user123',cardNumber:'****1234',cardHolderName:'John Doe',cardType:'Visa',issuer:'Bank A',creditLimit:5000,availableCredit:3000,outstandingAmount:2000,expiryDate:'12/25',isActive:true};
}
return response.data;
}}}
});
}]);
})();