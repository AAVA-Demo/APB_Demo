(function(){
'use strict';
angular.module('dashboardModule').directive('kpiTile',[function(){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@',color:'@'},
templateUrl:'src/app/dashboard/kpi-tile.template.html'
};
}]);
})();