(function(){
'use strict';
angular.module('multiCardModule').service('CardDataService',['$http','$q','AuthService','ApiGatewayService',function($http,$q,AuthService,ApiGatewayService){
this.getCardPortfolio=function(){
var requests=[];
for(var i=0;i<10;i++){
requests.push(ApiGatewayService.get('/cards'));
}
return $q.all(requests).then(function(responses){
var allCards=[];
responses.forEach(function(cards){
allCards=allCards.concat(cards);
});
var totalCreditLimit=0;
var totalOutstanding=0;
allCards.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
totalOutstanding+=card.outstandingAmount||0;
});
return{
userId:'user123',
cards:allCards,
totalCards:allCards.length,
totalCreditLimit:totalCreditLimit,
totalOutstanding:totalOutstanding
};
});
};
this.getCardDetails=function(cardId){
return ApiGatewayService.get('/cards/'+cardId);
};
}]);
})();