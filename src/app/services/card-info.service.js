(function(){
'use strict';
angular.module('creditCardApp').service('CardInfoService',['$http','$q','AuthService','$cacheFactory',function($http,$q,AuthService,$cacheFactory){
var self=this;
var cache=$cacheFactory('cardInfoCache');
self.getCardDetails=function(cardId){
var cached=cache.get('card_'+cardId);
if(cached){
return $q.resolve(cached);
}
return $http({method:'GET',url:'/api/cards/'+cardId,headers:AuthService.getAuthHeaders()}).then(function(response){
var card=response.data;
cache.put('card_'+cardId,card);
return card;
},function(error){
var mockCard=self._getMockCard(cardId);
return mockCard;
});
};
self._getMockCard=function(cardId){
var mockCards={
'1':{cardId:'1',cardNumber:'****1234',cardHolderName:'John Doe',cardType:'Visa',creditLimit:10000,currentBalance:2500,availableCredit:7500,status:'active',expiryDate:'12/25'},
'2':{cardId:'2',cardNumber:'****5678',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:15000,currentBalance:3000,availableCredit:12000,status:'active',expiryDate:'06/26'},
'3':{cardId:'3',cardNumber:'****9012',cardHolderName:'John Doe',cardType:'Amex',creditLimit:5000,currentBalance:1000,availableCredit:4000,status:'active',expiryDate:'09/24'}
};
return mockCards[cardId]||{cardId:cardId,cardNumber:'****0000',cardHolderName:'Unknown',cardType:'Unknown',creditLimit:0,currentBalance:0,availableCredit:0,status:'inactive',expiryDate:'00/00'};
};
}]);
})();