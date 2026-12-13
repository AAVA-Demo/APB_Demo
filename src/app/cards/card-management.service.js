(function(){
'use strict';
angular.module('cardManagementModule').service('CardManagementService',['CardRepositoryFactory','UserProfileService',function(CardRepositoryFactory,UserProfileService){
const self=this;
self.getUserCards=function(){
const userId=UserProfileService.getUserId();
return CardRepositoryFactory.getCardsByUser(userId);
};
self.getCardDetails=function(cardId){
return CardRepositoryFactory.getCardDetails(cardId);
};
}]);
})();