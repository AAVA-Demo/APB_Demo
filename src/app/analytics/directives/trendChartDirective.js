(function(){
'use strict';
angular.module('analyticsModule')
.directive('trendChart',['analyticsService',function(analyticsService){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="trendChart" width="400" height="200"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(item){return item.month;});
var values=newData.map(function(item){return item.totalSpend;});
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
});
}
};
}]);
})();