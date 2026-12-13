(function(){
'use strict';
angular.module('cardManagementModule').service('CardManagementService',['CardRepositoryFactory','UserProfileService','$q',function(CardRepositoryFactory,UserProfileService,$q){
this.getUserCards=function(){
const userId=UserProfileService.getUserId();
return CardRepositoryFactory.getCardsByUser(userId).then(function(cards){
return{userId:userId,cards:cards};
});
};
}]);
})();