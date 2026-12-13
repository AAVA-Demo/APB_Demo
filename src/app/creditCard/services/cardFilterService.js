(function(){
'use strict';
angular.module('creditCardModule').service('CardFilterService',[function(){
var self=this;
self.filterState={cardType:'',status:'',searchTerm:''};
self.applyFilters=function(cards){
if(!cards||cards.length===0)return[];
return cards.filter(function(card){
var matchType=!self.filterState.cardType||card.cardType===self.filterState.cardType;
var matchStatus=!self.filterState.status||card.status===self.filterState.status;
var matchSearch=!self.filterState.searchTerm||card.cardNumber.includes(self.filterState.searchTerm)||card.cardHolderName.toLowerCase().includes(self.filterState.searchTerm.toLowerCase());
return matchType&&matchStatus&&matchSearch;
});
};
self.setFilter=function(filterType,value){
self.filterState[filterType]=value;
};
self.clearFilters=function(){
self.filterState={cardType:'',status:'',searchTerm:''};
};
}]);
})();