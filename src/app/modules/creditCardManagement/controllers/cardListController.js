(function(){
'use strict';
angular.module('creditCardManagement')
.controller('CardListController',['CreditCardService','UserProfileService','CardComparisonFactory','$scope',function(CreditCardService,UserProfileService,CardComparisonFactory,$scope){
const vm=this;
vm.cards=[];
vm.userProfile=null;
vm.comparison=null;
vm.loading=true;
vm.error=null;
vm.showComparison=false;
vm.currentPage=1;
vm.pageSize=10;
function init(){
vm.loading=true;
UserProfileService.getUserProfile('user123').then(function(profile){
vm.userProfile=profile;
return CreditCardService.getCards(profile.userId,vm.currentPage);
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load credit cards.';
vm.loading=false;
});
}
vm.triggerComparison=function(){
if(vm.cards.length>0){
vm.comparison=CardComparisonFactory.calculateMetrics(vm.cards);
vm.showComparison=true;
}
};
vm.hideComparison=function(){
vm.showComparison=false;
};
vm.loadMore=function(){
vm.currentPage++;
CreditCardService.getCards(vm.userProfile.userId,vm.currentPage).then(function(cards){
vm.cards=vm.cards.concat(cards);
}).catch(function(err){
console.error('Failed to load more cards:',err);
});
};
init();
}]);
})();