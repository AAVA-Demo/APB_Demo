(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="categoryChart"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(!newData||!newData.length){return}
var labels=newData.map(function(c){return c.category});
var amounts=newData.map(function(c){return c.amount});
if(chart){chart.destroy()}
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:amounts,
backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options:{responsive:true,maintainAspectRatio:true,title:{display:true,text:'Category-Wise Spending'}}
});
});
}
};
}]);
})();