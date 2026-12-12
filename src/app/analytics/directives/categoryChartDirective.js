(function(){
'use strict';
angular.module('analyticsModule')
.directive('categoryChart',['analyticsService',function(analyticsService){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="categoryChart" width="400" height="200"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(item){return item.category;});
var values=newData.map(function(item){return item.totalSpend;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:colors}]},options:{responsive:true,maintainAspectRatio:false,legend:{position:'bottom'}}});
}
});
}
};
}]);
})();