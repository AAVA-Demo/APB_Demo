(function(){
'use strict';
angular.module('creditCardApp').service('cardManagerService',['creditCardDataFactory','$cacheFactory','$q',function(creditCardDataFactory,$cacheFactory,$q){
var self=this;
var cache=$cacheFactory('cardCache');
var state={selectedCardId:null,cards:[],filterCriteria:{},isLoading:false};
self.loadAllCards=function(){
var cached=cache.get('allCards');
if(cached){
state.cards=cached;
return $q.resolve(cached);
}
state.isLoading=true;
return creditCardDataFactory.getAllCards().then(function(cards){
state.cards=cards;
state.isLoading=false;
cache.put('allCards',cards);
return cards;
}).catch(function(error){
state.isLoading=false;
return $q.reject(error);
});
};
self.selectCard=function(cardId){
state.selectedCardId=cardId;
};
self.getState=function(){
return state;
};
self.setFilter=function(criteria){
state.filterCriteria=criteria;
};
}]);
})();