(function(){
'use strict';
angular.module('cardManagement').directive('cardDetailView',[function(){
return{
restrict:'E',
scope:{
card:'=',
spendSummary:'='
},
templateUrl:'src/app/modules/card-management/views/card-detail-view-template.html'
};
}]);
})();