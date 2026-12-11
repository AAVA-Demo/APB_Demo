(function(){
'use strict';
angular.module('creditCardApp.multiCard').service('CardManagementService',CardManagementService);
CardManagementService.$inject=['$q','$http','AuthFactory','API_CONFIG'];
function CardManagementService($q,$http,AuthFactory,API_CONFIG){
var service={
getAllUserCards:getAllUserCards
};
return service;
function getAllUserCards(){
return AuthFactory.verifyUser().then(function(authData){
var cardIds=authData.cardIds;
var promises={
cards:fetchCards(cardIds),
spending:fetchCardSpending(cardIds)
};
return $q.all(promises).then(function(results){
var cards=results.cards;
var spending=results.spending;
var enrichedCards=cards.map(function(card){
var cardSpending=spending.find(function(s){return s.cardId===card.cardId;})||{};
card.monthlySpend=cardSpending.monthlySpend||0;
card.usagePercentage=card.creditLimit>0?((card.currentBalance/card.creditLimit)*100).toFixed(2):0;
return card;
});
var comparison=calculateComparison(enrichedCards);
return{cards:enrichedCards,comparison:comparison};
});
});
}
function fetchCards(cardIds){
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.cards+'?ids='+cardIds.join(',');
return $http.get(url).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
}
function fetchCardSpending(cardIds){
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions+'/summary?cardIds='+cardIds.join(',');
return $http.get(url).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
}
function calculateComparison(cards){
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var totalAvailableCredit=cards.reduce(function(sum,c){return sum+c.availableCredit;},0);
var totalOutstanding=cards.reduce(function(sum,c){return sum+c.currentBalance;},0);
var highestSpendCard=cards.reduce(function(max,c){return c.monthlySpend>max.monthlySpend?c:max;},cards[0]||{});
var lowestUtilizationCard=cards.reduce(function(min,c){return c.usagePercentage<min.usagePercentage?c:min;},cards[0]||{});
return{
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstanding:totalOutstanding,
highestSpendCard:highestSpendCard,
lowestUtilizationCard:lowestUtilizationCard
};
}
}
})();