(function(){
'use strict';
angular.module('cardManagement').directive('cardDetail',cardDetail);
function cardDetail(){
return{restrict:'E',scope:{card:'='},templateUrl:'src/app/modules/card-management/views/card-detail-directive.html'};
}
})();