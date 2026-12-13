(function(){
'use strict';
angular.module('app.cards')
.controller('CardManagementController',['$scope','$routeParams','$filter','CardAggregationService','AuthService',function($scope,$routeParams,$filter,CardAggregationService,AuthService){
var vm=this;
vm.cards=[];
vm.filteredCards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.filterType='';
vm.init=function(){
AuthService.getUserId().then(function(userId){
vm.userId=userId;
if($routeParams.cardId){
vm.loadCardDetail($routeParams.cardId);
}else{
vm.loadAllCards();
}
}).catch(function(err){
vm.error='Authentication failed';
vm.loading=false;
});
};
vm.loadAllCards=function(){
vm.loading=true;
CardAggregationService.getAllCardsAggregated(vm.userId).then(function(cards){
vm.cards=cards;
vm.filteredCards=cards;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load cards';
vm.loading=false;
});
};
vm.loadCardDetail=function(cardId){
vm.loading=true;
CardAggregationService.aggregateCardData([cardId]).then(function(cards){
if(cards.length>0){
vm.selectedCard=cards[0];
}
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load card details';
vm.loading=false;
});
};
vm.applyFilter=function(type){
vm.filterType=type;
if(!type){
vm.filteredCards=vm.cards;
}else{
vm.filteredCards=$filter('filter')(vm.cards,{cardType:type});
}
};
vm.getUtilizationClass=function(utilization){
if(utilization<30)return 'success';
if(utilization<70)return 'warning';
return 'danger';
};
vm.init();
}]);
})();