(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['CardDataFactory','$q',CardManagementService]);
function CardManagementService(CardDataFactory,$q){
var self=this;
self.getAllCards=function(){
var deferred=$q.defer();
CardDataFactory.fetchCards().then(function(cards){
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.filterCards=function(cards,criteria){
if(!criteria||criteria==='All'){
return cards;
}
if(criteria==='High Utilization'){
return cards.filter(function(card){
var utilization=(card.currentBalance/card.creditLimit)*100;
return utilization>70;
});
}
if(criteria==='Low Balance'){
return cards.filter(function(card){
return card.availableCredit<(card.creditLimit*0.2);
});
}
return cards;
};
}
})();