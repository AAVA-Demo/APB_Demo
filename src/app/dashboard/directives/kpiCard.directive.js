(function(){
'use strict';
angular.module('dashboard').directive('kpiCard',[function(){
return{restrict:'E',scope:{title:'@',value:'@',icon:'@'},template:'<div class="kpi-card"><h3>{{title}}</h3><div class="kpi-value">{{value}}</div></div>'};
}]);
})();